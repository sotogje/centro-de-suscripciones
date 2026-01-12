# Investigación: Apps de Gestión de Suscripciones

Este documento resume el análisis de mercado de las aplicaciones líderes en gestión de suscripciones (como Rocket Money, Bobby, Subby) para guiar el desarrollo de nuestro proyecto.

## 1. El Estándar: ¿Qué tienen todos en común?
Cualquier app competitiva en este espacio incluye obligatoriamente:
- **Dashboard Centralizado:** Una vista unificada para ver el gasto total mensual y anual.
- **Alertas de Renovación:** Notificaciones antes de que ocurra el cargo.
- **Categorización:** Agrupación por tipos (Entretenimiento, Utilidades, Software).
- **Soporte Multimoneda:** Capacidad de gestionar gastos en diferentes divisas.

## 2. La Regla 80/20: El 20% de funciones que da el 80% del valor
Para un MVP (Producto Mínimo Viable) de alto impacto, estas son las funciones críticas que aportan el mayor valor al usuario:

### A. Visibilidad Inmediata (El Factor "Conciencia")
*   **Función:** Mostrar el **Gasto Total Anual** de forma prominente.
*   **Valor:** Los usuarios suelen subestimar sus gastos mensuales pequeños ($9.99/mes). Ver la cifra anual ($120/año) es el mayor motivador para tomar decisiones de ahorro.

### B. Alertas Preventivas (El Ahorro Real)
*   **Función:** Notificaciones **3 días y 1 día antes** del cobro.
*   **Valor:** Es la única utilidad "activa" de la app. Avisar después del cobro no aporta valor; avisar antes permite cancelar a tiempo.

### C. Facilitación de Cancelación (Reducción de Fricción)
*   **Función:** Instrucciones claras o enlaces directos para cancelar cada servicio.
*   **Valor:** La mayor frustración es no saber *dónde* cancelar. Aunque la app no pueda cancelar automáticamente (por privacidad/técnica), decir pasos exactos ("Ve a Ajustes -> Apple ID") resuelve el 90% del problema.

## 3. Análisis Rápido de Competidores
*   **Rocket Money:** Se centra en la negociación de facturas y cancelación automática (Modelo SaaS complejo).
*   **Bobby:** Destaca por su **diseño visual y simplicidad**. Iconos grandes, colores claros y muy poco texto. Es nuestro referente estético más cercano.
*   **Subby:** Funcional y simple, pero con un enfoque muy utilitario.

## 4. Recomendaciones para nuestro Proyecto
Basado en esto, nuestras prioridades de desarrollo deben ser:

1.  **Diseño:** Mantener la interfaz ultra-minimalista (Dark Mode) para que no abrume. La claridad visual es clave.
2.  **Datos:** Asegurar que el cálculo de "Total Mensual" y "Proyección Anual" sea el centro de la experiencia.
3.  **Acción:** Incluir un campo en el formulario de suscripción para "Notas de cancelación" o "URL de gestión", permitiendo al usuario guardar el "truco" para cancelar ese servicio más tarde.
