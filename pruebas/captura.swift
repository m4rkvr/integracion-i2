// Captura de pantalla real con WebKit (no hay Chrome ni Safari pilotable).
// Compilar:  swiftc -O pruebas/captura.swift -o pruebas/captura
// Usar:      pruebas/captura "http://127.0.0.1:8790/#/materia" salida.png 1440 900 4 [scrollY]
// Anula transiciones y animaciones: la ventana fuera de pantalla no las avanza
// y la captura se quedaría en la pantalla de carga.
// captura.swift URL salida.png ancho alto espera [scrollY]
import Cocoa
import WebKit

let args = CommandLine.arguments
let url = URL(string: args[1])!
let salida = args[2]
let ancho = Double(args[3]) ?? 1280
let alto = Double(args[4]) ?? 900
let espera = Double(args[5]) ?? 4
let scrollY = args.count > 6 ? Double(args[6]) ?? 0 : 0

class Delegado: NSObject, WKNavigationDelegate {
  func webView(_ w: WKWebView, didFinish n: WKNavigation!) {
    DispatchQueue.main.asyncAfter(deadline: .now() + espera) {
      w.evaluateJavaScript("window.scrollTo(0, \(scrollY)); (window.__errores||[]).join(' | ') + ' || boot=' + document.getElementById('boot').className + ' view=' + document.getElementById('view').innerHTML.length") { r, e in
        print("estado:", r ?? "nil", e ?? "")
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) {
          let conf = WKSnapshotConfiguration()
          w.takeSnapshot(with: conf) { img, err in
            if let img = img, let tiff = img.tiffRepresentation,
               let rep = NSBitmapImageRep(data: tiff),
               let png = rep.representation(using: .png, properties: [:]) {
              try? png.write(to: URL(fileURLWithPath: salida))
              print("ok \(salida)")
            } else { print("error \(String(describing: err))") }
            exit(0)
          }
        }
      }
    }
  }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let ventana = NSWindow(contentRect: NSRect(x: 0, y: 0, width: ancho, height: alto),
                       styleMask: [.borderless], backing: .buffered, defer: false)
let web = WKWebView(frame: NSRect(x: 0, y: 0, width: ancho, height: alto))
let d = Delegado()
let recoger = WKUserScript(source: "window.__errores=[]; window.addEventListener('error', function(e){ window.__errores.push((e.message||'') + ' @ ' + (e.filename||'') + ':' + (e.lineno||'')); }, true); window.addEventListener('unhandledrejection', function(e){ window.__errores.push('rechazo: ' + e.reason); });", injectionTime: .atDocumentStart, forMainFrameOnly: true)
web.configuration.userContentController.addUserScript(recoger)
let quieto = WKUserScript(source: "var st=document.createElement('style'); st.textContent='*,*::before,*::after{transition:none!important;animation:none!important}'; document.head.appendChild(st);", injectionTime: .atDocumentEnd, forMainFrameOnly: true)
web.configuration.userContentController.addUserScript(quieto)
web.navigationDelegate = d
ventana.contentView = web
web.load(URLRequest(url: url))
DispatchQueue.main.asyncAfter(deadline: .now() + 30) { print("timeout"); exit(1) }
app.run()
