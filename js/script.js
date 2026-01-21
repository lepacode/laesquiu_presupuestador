// --- CONFIGURACIÓN ---
// El número ahora es dinámico, ingresado por el usuario con prefijo 54 automático

// Gastos Fijos
const GASTOS_FIJOS = {
    alquiler: 700000,
    iluminacion: 700000,
    grupo: 600000
};
const TOTAL_FIJO = GASTOS_FIJOS.alquiler + GASTOS_FIJOS.iluminacion + GASTOS_FIJOS.grupo;

// Datos del Menú
const MENU_DATA = [
    {
        categoria: "Empanadas",
        items: [
            { nombre: "Empanadas de carne", desc: "Tradicional tucumana, jugosa, al horno", precio: 700 },
            { nombre: "Empanadas de pollo", desc: "Pollo condimentado, al horno", precio: 570 },
            { nombre: "Empanadas de jamón y queso", desc: "Clásica, masa crocante", precio: 600 },
            { nombre: "Empanadas de humita", desc: "Choclo cremoso, opción vegetariana", precio: 550 }
        ]
    },
    {
        categoria: "Perniles",
        items: [
            { nombre: "Pernil de cerdo clásico", desc: "Cerdo asado lento, panes y salsas básicas", precio: 2500 },
            { nombre: "Pernil de cerdo premium", desc: "Cerdo seleccionado, panes artesanales, salsas gourmet", precio: 3200 },
            { nombre: "Pernil de ternera", desc: "Ternera braseada, panes y salsas", precio: 3500 }
        ]
    },
    {
        categoria: "Sándwiches",
        items: [
            { nombre: "Sándwich de milanesa", desc: "Milanesa de carne o pollo en pan francés", precio: 1200 },
            { nombre: "Sándwich de bondiola", desc: "Bondiola desmenuzada con salsa BBQ", precio: 1500 },
            { nombre: "Sándwiches de miga", desc: "Surtidos: Jamón y queso, pollo, verdura", precio: 900 }
        ]
    },
    {
        categoria: "Picadas",
        items: [
            { nombre: "Picada clásica", desc: "Quesos, fiambres, aceitunas y pan", precio: 1800 },
            { nombre: "Picada premium", desc: "Quesos especiales, fiambres seleccionados, frutos secos", precio: 2500 }
        ]
    },
    {
        categoria: "Pizza Party",
        items: [
            { nombre: "Pizza party clásica", desc: "Muzza, jamón, napolitana", precio: 2000 },
            { nombre: "Pizza party premium", desc: "Variedades especiales (rúcula, roquefort, 4 quesos)", precio: 2600 }
        ]
    },
    {
        categoria: "Islas / Estaciones",
        items: [
            { nombre: "Isla de tacos", desc: "Carne, pollo, verduras, salsas y tortillas", precio: 2300 },
            { nombre: "Isla finger food", desc: "Tequeños, bastones de mozzarella, nuggets", precio: 2100 },
            { nombre: "Isla de sándwiches calientes", desc: "Mini hamburguesas, pebetes y lomitos", precio: 2400 }
        ]
    },
    {
        categoria: "Finger Food Individual",
        items: [
            { nombre: "Mini hamburguesas", desc: "Carne vacuna, pan artesanal", precio: 1400 },
            { nombre: "Tequeños", desc: "Palitos de queso fritos", precio: 1200 },
            { nombre: "Bastones de pollo", desc: "Pollo rebozado con dips", precio: 1300 }
        ]
    },
    {
        categoria: "Mesa Dulce",
        items: [
            { nombre: "Mesa dulce básica", desc: "Cookies, brownies, budines", precio: 1200 },
            { nombre: "Mesa dulce premium", desc: "Tartas, mini postres, shots dulces", precio: 1800 }
        ]
    },
    {
        categoria: "Bebidas / Barra",
        items: [
            { nombre: "Bebidas sin alcohol", desc: "Gaseosas, agua, hielo", precio: 900 },
            { nombre: "Barra de tragos clásica", desc: "Fernet, gin tonic, cuba libre", precio: 2000 },
            { nombre: "Barra premium", desc: "Tragos de autor y marcas premium", precio: 2800 }
        ]
    }
];

// --- DOM ELEMENTS ---
const containerItems = document.getElementById('listaItems');
const selectEvento = document.getElementById('selectEvento');
const otroContenedor = document.getElementById('otroContenedor');
const inputOtroEvento = document.getElementById('inputOtroEvento');
const inputPersonas = document.getElementById('inputPersonas');
const elTotalGeneral = document.getElementById('totalGeneral');
const elTotalPersona = document.getElementById('totalPersona');
const elMensajeError = document.getElementById('mensajeError');
const opcionOtroOriginal = document.getElementById('opcionOtro');

const formatMoney = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });

// --- LÓGICA "OTRO EVENTO" ---
selectEvento.addEventListener('change', () => {
    if (selectEvento.value === "Otro") {
        otroContenedor.classList.add('otro__contenedor--activo');
        inputOtroEvento.focus();
    } else {
        otroContenedor.classList.remove('otro__contenedor--activo');
    }
});

function cancelarOtro() {
    otroContenedor.classList.remove('otro__contenedor--activo');
    selectEvento.value = "";
    inputOtroEvento.value = "";
}

function aceptarOtro() {
    const valor = inputOtroEvento.value.trim();
    if (valor === "") {
        inputOtroEvento.focus();
        return;
    }

    // Crear una nueva opción con el texto escrito
    const nuevaOpcion = document.createElement('option');
    nuevaOpcion.value = valor;
    nuevaOpcion.textContent = valor;

    // Insertarla antes de la opción "Otro" original
    selectEvento.insertBefore(nuevaOpcion, opcionOtroOriginal);

    // Seleccionarla automáticamente
    selectEvento.value = valor;

    // Limpiar y cerrar panel
    inputOtroEvento.value = "";
    otroContenedor.classList.remove('otro__contenedor--activo');
}

// --- RENDERIZADO ---
function renderizarMenu() {
    MENU_DATA.forEach(cat => {
        const section = document.createElement('div');
        section.className = 'categoria__contenedor';
        const title = document.createElement('h3');
        title.className = 'categoria__titulo';
        title.textContent = cat.categoria;
        section.appendChild(title);

        cat.items.forEach(item => {
            const row = document.createElement('label');
            row.className = 'item__fila';
            const info = document.createElement('div');
            info.className = 'item__info';
            const name = document.createElement('span');
            name.className = 'item__nombre';
            name.textContent = item.nombre;
            const desc = document.createElement('span');
            desc.className = 'item__desc';
            desc.textContent = item.desc;
            info.appendChild(name);
            info.appendChild(desc);

            const wrapper = document.createElement('div');
            wrapper.className = 'item__checkbox-wrapper';
            const check = document.createElement('input');
            check.type = 'checkbox';
            check.className = 'item__checkbox';
            check.dataset.precio = item.precio;
            check.dataset.nombre = item.nombre;
            check.addEventListener('change', calcularPresupuesto);

            wrapper.appendChild(check);
            row.appendChild(info);
            row.appendChild(wrapper);
            section.appendChild(row);
        });
        containerItems.appendChild(section);
    });
}

// --- CÁLCULO ---
function calcularPresupuesto() {
    const personasVal = inputPersonas.value;
    const personas = parseInt(personasVal);

    if (!personasVal || personas < 1) {
        elTotalGeneral.textContent = '$0';
        elTotalPersona.textContent = '$0';
        if (personasVal !== "") elMensajeError.style.display = 'block';
        return;
    }
    elMensajeError.style.display = 'none';

    let comidaPorPersona = 0;
    document.querySelectorAll('.item__checkbox:checked').forEach(chk => {
        comidaPorPersona += parseInt(chk.dataset.precio);
    });

    const totalVar = comidaPorPersona * personas;
    const totalFinal = totalVar + TOTAL_FIJO;
    const porPersona = totalFinal / personas;

    elTotalGeneral.textContent = formatMoney.format(Math.round(totalFinal));
    elTotalPersona.textContent = formatMoney.format(Math.round(porPersona));
}

// --- ENVÍO WHATSAPP ---
// --- GESTIÓN DE MODAL Y ENVÍO ---
const modalWhatsapp = document.getElementById('modalWhatsapp');
const inputTelefonoCliente = document.getElementById('inputTelefonoCliente');

function abrirModalWhatsApp() {
    // Validaciones previas antes de abrir el modal
    const personas = inputPersonas.value;
    let tipoEvento = selectEvento.value;

    if (!tipoEvento || tipoEvento === "Otro") {
        selectEvento.focus();
        // Podríamos mostrar un toast o alerta visual aquí si fuera necesario
        return;
    }

    if (!personas || personas < 1) {
        inputPersonas.focus();
        elMensajeError.style.display = 'block';
        return;
    }

    // Si todo está ok, mostrar modal
    modalWhatsapp.classList.add('modal__overlay--activo');
    setTimeout(() => inputTelefonoCliente.focus(), 100);
}

function cerrarModalWhatsApp() {
    modalWhatsapp.classList.remove('modal__overlay--activo');
    inputTelefonoCliente.value = ""; // Limpiar input
}

// Cerrar modal al hacer click afuera
modalWhatsapp.addEventListener('click', (e) => {
    if (e.target === modalWhatsapp) {
        cerrarModalWhatsApp();
    }
});

function confirmarEnvioWhatsApp() {
    const telefonoCliente = inputTelefonoCliente.value.trim();

    if (!telefonoCliente) {
        alert("Por favor ingrese un número de teléfono.");
        inputTelefonoCliente.focus();
        return;
    }

    // Construir número final (54 + número ingresado)
    const numeroFinal = "54" + telefonoCliente;

    // Recopilar datos para el mensaje
    const nombre = document.getElementById('inputNombre').value || "No especificado";
    const fecha = document.getElementById('inputFecha').value || "No especificada";
    const personas = inputPersonas.value;
    const tipoEvento = selectEvento.value;

    // Calcular validez (30 días)
    const hoy = new Date();
    const fechaValidez = new Date(hoy);
    fechaValidez.setDate(hoy.getDate() + 30);
    const opcionesFecha = { day: 'numeric', month: 'long', year: 'numeric' };
    const fechaValidezStr = fechaValidez.toLocaleDateString('es-AR', opcionesFecha);

    let itemsSeleccionados = [];
    document.querySelectorAll('.item__checkbox:checked').forEach(chk => {
        itemsSeleccionados.push(`• ${chk.dataset.nombre}`);
    });

    const total = elTotalGeneral.textContent;
    const porPersona = elTotalPersona.textContent;

    const mensaje = `*SALÓN LA ESQUIU EVENTOS *%0A` +
        `----------------------------------%0A` +
        `*Cliente:* ${nombre}%0A` +
        `*Evento:* ${tipoEvento}%0A` +
        `*Fecha:* ${fecha}%0A` +
        `*Invitados:* ${personas}%0A%0A` +
        `*Servicios Seleccionados:*%0A` +
        (itemsSeleccionados.length > 0 ? itemsSeleccionados.join('%0A') : "Ningún servicio extra") + `%0A%0A` +
        `*Gastos Fijos Incluidos:*%0A` +
        `• Alquiler del salón%0A` +
        `• Iluminación%0A` +
        `• Grupo electrógeno%0A%0A` +
        `----------------------------------%0A` +
        `*TOTAL POR PERSONA:* ${porPersona}%0A` +
        `*TOTAL GENERAL:* ${total}%0A` +
        `----------------------------------%0A` +
        `*Presupuesto válido por 30 días hasta ${fechaValidezStr}*`;

    // Enviar y cerrar
    window.open(`https://wa.me/${numeroFinal}?text=${mensaje}`, '_blank');
    cerrarModalWhatsApp();
}

renderizarMenu();
inputPersonas.addEventListener('input', calcularPresupuesto);
calcularPresupuesto();