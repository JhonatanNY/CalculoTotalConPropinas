# 🍽️ Calculadora de Propinas y Consumo

Aplicación web desarrollada con React y TypeScript que permite registrar pedidos de un menú, calcular el subtotal, aplicar porcentajes de propina y obtener el total a pagar.

## 📚 Objetivo

El objetivo de este proyecto es practicar conceptos fundamentales de React mediante la construcción de una aplicación interactiva para la gestión de pedidos y cálculo automático de propinas.

---

## 🚀 Tecnologías utilizadas

* React
* TypeScript
* Vite
* Tailwind CSS
* Local Storage

---

## 🧠 Conceptos aplicados

### React Hooks

* useState
* useEffect
* useMemo

### Custom Hooks

Implementación de un hook personalizado:

```typescript
useOrder()
```

Encargado de gestionar:

* Estado de la orden.
* Persistencia de datos.
* Agregado y eliminación de productos.
* Gestión de propinas.

### Persistencia de datos

Uso de Local Storage para almacenar:

* Productos seleccionados.
* Porcentaje de propina.

La información permanece disponible incluso después de recargar la página.

### Optimización

Uso de useMemo para evitar cálculos innecesarios:

* Subtotal.
* Propina.
* Total a pagar.

### TypeScript

Definición de tipos personalizados:

```typescript
type MenuItems
type OrderItem
```

Garantizando mayor seguridad y mantenibilidad del código.

---

## ✨ Funcionalidades

### Menú interactivo

Permite seleccionar productos desde una lista de alimentos y bebidas.

### Gestión de pedidos

* Agregar productos.
* Incrementar cantidades automáticamente.
* Eliminar productos del pedido.

### Cálculo automático

La aplicación calcula automáticamente:

* Subtotal.
* Monto de propina.
* Total a pagar.

### Porcentajes de propina

Opciones disponibles:

* 10%
* 20%
* 50%

### Reinicio de orden

Permite limpiar completamente la orden y comenzar una nueva.

---

## 💡 Aprendizajes obtenidos

Durante este proyecto practiqué:

* Desarrollo de interfaces con React.
* Uso de TypeScript para tipado estático.
* Creación de Custom Hooks.
* Persistencia de información con Local Storage.
* Optimización mediante useMemo.

---

## 📈 Posibles mejoras futuras

* Integración con una API REST.
* Gestión global de estado mediante Context API.
* Historial de órdenes.
* Autenticación de usuarios.
* Base de datos para almacenamiento persistente.
* Generación de comprobantes o tickets.

---

## 👨‍💻 Autor

Proyecto desarrollado como parte de mi proceso de aprendizaje en React, TypeScript y desarrollo Frontend moderno.


