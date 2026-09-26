#!/bin/bash
# ============================================================
#  Las tres suites. Doble clic en Finder, o ./pruebas/probar.command
#  Sale con código 1 si alguna falla.
# ============================================================
cd "$(dirname "$0")/.." || exit 1

fallo=0
for suite in probar_modulos probar_contenido probar_vistas; do
  echo ""
  echo "── $suite"
  python3 "pruebas/$suite.py" || fallo=1
done

echo ""
if [ $fallo -eq 0 ]; then echo "  ✅ todo en verde"; else echo "  ✗ hay fallos"; fi
exit $fallo
