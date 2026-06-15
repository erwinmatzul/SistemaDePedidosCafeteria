class Producto {

    #nombre
    #precio
    #categoria
    #descripcion
    #id
    constructor(nombre, precio, categoria, descripcion, imagen) {
        this.nombre = nombre
        this.precio = precio
        this.categoria = categoria
        this.descripcion = descripcion
        this.id = Date.now() + Math.floor(Math.random() * 100)
        this.imagen = imagen;
    }

    get nombre() {
        return this.#nombre
    }

    set nombre(valor) {
        this.#nombre = valor
    }

    get precio() {
        return this.#precio
    }

    set precio(valor) {
        this.#precio = valor
    }

    get categoria() {
        return this.#categoria
    }

    set categoria(valor) {
        this.#categoria = valor
    }

    get descripcion() {
        return this.#descripcion
    }

    set descripcion(valor) {
        this.#descripcion = valor
    }

    get id() {
        return this.#id
    }

    set id(valor) {
        this.#id = valor
    }
}

class Pedido {

    #data

    constructor(data) {
        this.data = data
    }

    get data() {
        return this.#data
    }

    set data(valor) {
        this.#data = valor
    }

    agregarProductos(producto) {

        const copiaProducto = {
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1,
            subTotal: producto.precio,
            id: producto.id
        }

        let dataEncontrada = this.#data.find(prod => prod.id == copiaProducto.id)

        if (dataEncontrada == undefined) {
            this.#data.push(copiaProducto)

        } else {
            this.aumentarCantidad(dataEncontrada)
            this.subTotalCalculo(dataEncontrada)
        }
    }

    aumentarCantidad(producto) {
        producto.cantidad++
    }

    disminuirCantidad(producto) {
        producto.cantidad--
    }

    eliminarProducto(id) {
        this.data = this.#data.filter(prod => prod.id != id)
    }
    subTotalCalculo(producto) {
        producto.subTotal = producto.cantidad * producto.precio
    }

    sumaSubTotal() {
        return this.data.reduce((acumulador, producto) => acumulador + producto.subTotal, 0)
    }

    calcularImpuesto() {
        return parseFloat((this.sumaSubTotal() * 0.12).toFixed(2))
    }

    totalFinal() {
        return parseFloat((this.sumaSubTotal() + this.calcularImpuesto()).toFixed(2))
    }

    limpiarPedido() {
        this.data = []
    }
}

let pedido1 = new Producto("Café Americano", 12, "Bebida caliente", "Café negro tradicional extraído con granos seleccionados.", "./image/cafe-americano.jpg");
let pedido2 = new Producto("Café Latte", 18, "Bebida caliente", "Café con leche espumada y una textura sedosa inigualable.", "./image/cafe-latte.jpg");
let pedido3 = new Producto("Frappe de Chocolate", 25, "Bebida fría", "Bebida fría granizada con chocolate premium y crema batida.", "./image/frappe-chocolate.jpg");
let pedido4 = new Producto("Smoothie de Fresa", 22, "Bebida fría", "Batido natural y refrescante de fresas frescas de temporada.", "./image/smoothie-fresa.jpg");
let pedido5 = new Producto("Muffin de Vainilla", 15, "Postre", "Pan dulce esponjoso y suave con aroma a vainilla natural.", "./image/muffin-vainilla.jpg");
let pedido6 = new Producto("Cheesecake", 28, "Postre", "Pastel frío de queso crema sobre base crocante de galleta.", "./image/cheesecake.jpg");
let pedido7 = new Producto("Sandwich de Pollo", 30, "Comida", "Sandwich artesanal con pechuga de pollo, vegetales frescos y aderezo.", "./image/sandwich-pollo.jpg");
let pedido8 = new Producto("Bagel con Queso", 20, "Comida", "Bagel horneado y tostado, untado con generoso queso crema.", "./image/bagel-queso.jpg");

let dataProductos = [pedido1, pedido2, pedido3, pedido4, pedido5, pedido6, pedido7, pedido8]
const nuevoPedido = new Pedido([])

const productosContainer = document.querySelector("#products-container")
const pedidosContainer = document.querySelector("#order-items-container")
const sumaSubTotal = document.querySelector("#summary-subtotal")
const impuesto = document.querySelector("#summary-tax")
const totalFinal = document.querySelector("#summary-total")
const btnFinalizarOrden = document.querySelector("#btn-finalize-order")
const listaPedidoProd = document.querySelector("#receipt-products-list")
const totalApagar = document.querySelector("#receipt-total-value")
const seccionTotales = document.querySelector(".order-totals-section")
const containerBtnFinalizado = document.querySelector(".containerBtnFinalizado")
const pedidoVacio = document.querySelector(".pedidoVacio")
const vaciarPedidos = document.querySelector("#btn-clear-order")
const btnNuevoPedidoModal = document.querySelector("#btnNuevoPedidoModal")
const textoCantidadProductos = document.querySelector(".count-badge")
const categoriaFilter = document.querySelector("#categories-filter-container")
const buscador = document.querySelector("#product-search")
const btnCategorias = document.querySelectorAll(".btn-filter")
const btnTodoCategoria = document.querySelector(".todo")
textoCantidadProductos.textContent = `${dataProductos.length} Productos cargados`

const renderizarProductos = (dataProductos) => {

    let html = ``
    dataProductos.forEach(producto => {

        html += `
 <div class="col">
    <div class="card product-card h-100">
        <div class="card-body">

          <div class="mb-2"> <span class="badge category-tag ${producto.categoria == "Bebida caliente" ? "cat-caliente" : producto.categoria == "Bebida fría" ? "cat-fria" : producto.categoria == "Postre" ? "cat-postre" : producto.categoria == "Comida" ? "cat-comida" : ""}">${producto.categoria}</span> </div>
            <div class="d-flex gap-3 align-items-center">

                <img src="${producto.imagen}" alt="${producto.nombre}" class="product-image-small">

                <div class="flex-grow-1">
                    <h3 class="product-title h6 mb-1">${producto.nombre}</h3>

                    <p class="product-description mb-2">${producto.descripcion}</p>

                    <div class="d-flex justify-content-between align-items-center">
                        <div class="price-container">
                            <span class="price-label text-muted d-block">Precio</span>
                            <span class="product-price">Q${producto.precio}.00</span>
                        </div>

                        <button
                            class="btn btn-add-compact btnAgregar" data-id="${producto.id}" title="Agregar al pedido">
                            <i class="fa-solid fa-plus btnAgregar" data-id="${producto.id}"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
    `
})
    productosContainer.innerHTML = html
}

renderizarProductos(dataProductos)

const renderizarPedidos = (data) => {
    let html = ``

    data.forEach(prod => {

        html += `
    <div class="order-item pb-3 mb-3 border-bottom">
        <div class="d-flex justify-content-between align-items-start mb-1">
            <div>
                 <h4 class="order-item-title m-0">${prod.nombre}</h4>
                 <span class="order-item-meta text-muted">Precio unitario: ${prod.precio}</span>
                 </div>
                 <span class="order-item-subtotal">Q${prod.subTotal}</span>
            </div>
                <div class="d-flex justify-content-between align-items-center mt-2 btnContenedor">
                    <div class="quantity-control-group d-flex align-items-center">

                        <button class="btn btn-qty-minus disminuir" data-id="${prod.id}"><i class="fa-solid fa-minus disminuir" data-id="${prod.id}"></i></button>
                        <span class="quantity-value px-3 fw-bold">${prod.cantidad}</span>
                        <button class="btn btn-qty-plus aumentar" data-id="${prod.id}"><i class="fa-solid fa-plus aumentar" data-id="${prod.id}"></i></button>

                    </div>
                    <button class="btn btn-delete-item text-danger btn-sm p-1 eliminar" data-id="${prod.id}">
                      <i class="fa-solid fa-trash-can me-1 eliminar" data-id="${prod.id}"></i> Eliminar
                     </button>
               </div>
          </div>
        `
    })
    pedidosContainer.innerHTML = html
}

productosContainer.addEventListener("click", (event) => {
    let componente = event.target

    if (componente.classList.contains("btnAgregar")) {

        if (nuevoPedido.data.length == 0) {
            pedidosContainer.classList.remove("d-none")
            seccionTotales.classList.remove("d-none")
            containerBtnFinalizado.classList.remove("d-none")
            vaciarPedidos.classList.remove("d-none")
            pedidoVacio.classList.add("d-none")
        }

        let producto = dataProductos.find(prod => prod.id == componente.getAttribute("data-id"))
        nuevoPedido.agregarProductos(producto)
        renderizarPedidos(nuevoPedido.data)
        actualizarTotales()
    }
})

const actualizarCantidades = (nuevoPedido, metodo, componente, btnEvento) => {

    let producto = nuevoPedido.data.find(producto => producto.id == componente.getAttribute("data-id"))

    if (producto.cantidad == 1 && "disminuir" == btnEvento) {
        return

    } else {
        metodo(producto)
        nuevoPedido.subTotalCalculo(producto)
        renderizarPedidos(nuevoPedido.data)
        actualizarTotales()
    }
}

const actualizarTotales = () => {
    sumaSubTotal.textContent = `Q${nuevoPedido.sumaSubTotal()}.00`
    impuesto.textContent = `Q${nuevoPedido.calcularImpuesto()}`
    totalFinal.textContent = `Q${nuevoPedido.totalFinal()}`
}

pedidosContainer.addEventListener("click", (event) => {

    let componente = event.target

    if (componente.classList.contains("aumentar")) {
        actualizarCantidades(nuevoPedido, metodo = nuevoPedido.aumentarCantidad, componente, sumaSubTotal)
    }

    else if (componente.classList.contains("disminuir")) {
        actualizarCantidades(nuevoPedido, metodo = nuevoPedido.disminuirCantidad, componente, "disminuir", sumaSubTotal)
    }

    else if (componente.classList.contains("eliminar")) {
        let id = componente.getAttribute("data-id")
        nuevoPedido.eliminarProducto(id)
        renderizarPedidos(nuevoPedido.data)
        actualizarTotales()
        verificarExistenciaPedidos(nuevoPedido, null)
    }
})

btnFinalizarOrden.addEventListener("click", (event) => {
    renderizarResumenCompra(nuevoPedido)
})

const renderizarResumenCompra = (nuevoPedido) => {

    let html = ``

    nuevoPedido.data.forEach(prod => {
        html += `
     <li class="d-flex justify-content-between py-1 small">
         <span>- ${prod.nombre} <strong class="text-dark">x${prod.cantidad}</strong></span>
         <span class="font-monospace">Q${prod.subTotal}</span>
    </li>
    `
    })
    listaPedidoProd.innerHTML = html
    totalApagar.textContent = nuevoPedido.totalFinal()
}

vaciarPedidos.addEventListener("click", () => {
    nuevoPedido.limpiarPedido()
    verificarExistenciaPedidos(nuevoPedido, "vaciar")
})

btnNuevoPedidoModal.addEventListener("click", () => {
    nuevoPedido.limpiarPedido()
    verificarExistenciaPedidos(nuevoPedido, "vaciar")
})

const verificarExistenciaPedidos = (nuevoPedido, comportamiento) => {
    if (nuevoPedido.data.length == 0 || "vaciar" == comportamiento) {
        pedidosContainer.classList.add("d-none")
        seccionTotales.classList.add("d-none")
        containerBtnFinalizado.classList.add("d-none")
        vaciarPedidos.classList.add("d-none")
        pedidoVacio.classList.remove("d-none")
    }
}

let filtro = []
let categoria = dataProductos

const filtros = (valorCategoria, valorInput) => {

    filtro = dataProductos.filter(prod => prod.categoria == valorCategoria && prod.nombre.toLowerCase().includes(valorInput))
    renderizarProductos(filtro)
}

buscador.addEventListener("input", (event) => {

    let data = []
    data = categoria.filter(prod => prod.nombre.toLowerCase().includes(buscador.value.toLowerCase()))
    renderizarProductos(data)
})

const agregarColorCategorias = (btnCategorias, componente) => {
    btnCategorias.forEach(prod => prod.classList.remove("active"))
    componente.classList.add("active")
}
categoriaFilter.addEventListener("click", (event) => {

    let componente = event.target

    if (componente.classList.contains("todo")) {

        agregarColorCategorias(btnCategorias, btnTodoCategoria)
        renderizarProductos(dataProductos)
        categoria = dataProductos
    }

    if (componente.classList.contains("bebidaCaliente")
        || componente.classList.contains("bebidaFria")
        || componente.classList.contains("postre")
        || componente.classList.contains("comida")) {
        
        let valorCategoria = componente.getAttribute("data-category")
        let btn = document.querySelector(`button[data-category="${valorCategoria}"]`)
        agregarColorCategorias(btnCategorias, btn)
  
        let valorInput = buscador.value.trim().toLowerCase()
        categoria = dataProductos.filter(prod => prod.categoria == valorCategoria)

        filtros(valorCategoria, valorInput)
    }
})
