
function descargarPDF() {
    // Verificar si jsPDF está cargado
    if (!window.jspdf) {
        alert("Error: La librería PDF no se cargó correctamente. Verifique su conexión a internet.");
        return;
    }

    const { jsPDF } = window.jspdf;
    // Formato A4, unidad mm
    const doc = new jsPDF({
        format: 'a4',
        unit: 'mm'
    });

    // --- RECOPILACIÓN DE DATOS ---
    const nombre = document.getElementById('inputNombre').value || "No especificado";
    const tipoEvento = document.getElementById('selectEvento').value || "No especificado";
    const fechaEventoInput = document.getElementById('inputFecha').value;
    let fechaEvento = "No especificada";

    if (fechaEventoInput) {
        const [year, month, day] = fechaEventoInput.split('-');
        fechaEvento = `${day}/${month}/${year}`;
    }

    const personas = document.getElementById('inputPersonas').value || "0";
    const totalGeneral = document.getElementById('totalGeneral').textContent;
    const totalPersona = document.getElementById('totalPersona').textContent;

    // Items seleccionados
    let items = [];
    document.querySelectorAll('.item__checkbox:checked').forEach(chk => {
        items.push({
            nombre: chk.dataset.nombre,
            precio: chk.dataset.precio
        });
    });

    // Calcular Fecha de Vencimiento
    const hoy = new Date();
    const fechaValidez = new Date(hoy);
    fechaValidez.setDate(hoy.getDate() + 30);
    const opcionesFecha = { day: 'numeric', month: 'long', year: 'numeric' };
    const fechaValidezStr = fechaValidez.toLocaleDateString('es-AR', opcionesFecha);

    // --- GENERACIÓN DEL PDF (DISEÑO COMPACTO) ---
    const pageWidth = doc.internal.pageSize.width; // 210mm
    const pageHeight = doc.internal.pageSize.height; // 297mm
    const margin = 15;
    let y = 15; // Empezamos bien arriba

    // 1. Título
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(33, 47, 61);
    doc.text("Presupuesto Salón Catalina Eventos", pageWidth / 2, y, null, null, "center");
    y += 8;

    // Línea separadora
    doc.setDrawColor(160, 210, 235);
    doc.setLineWidth(0.8);
    doc.line(margin, y, pageWidth - margin, y);
    y += 10;

    // 2. Información General
    // Usaremos dos columnas ficticias para los metadatos para ahorrar espacio vertical si es necesario, 
    // pero lineal se ve mejor. Vamos a compactar el interlineado.

    doc.setFontSize(10);
    const lineHeight = 6;

    // Columna Izquierda: Datos Cliente
    doc.setFont("helvetica", "bold");
    doc.text("DATOS DEL CLIENTE", margin, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 50, 50);

    // Dibujamos alineado a la izquierda
    doc.text(`Cliente:`, margin, y + lineHeight);
    doc.text(nombre, margin + 25, y + lineHeight);

    doc.text(`Fecha Evento:`, margin, y + lineHeight * 2);
    doc.text(fechaEvento, margin + 25, y + lineHeight * 2);

    // Columna Derecha: Datos Evento (mismo Y)
    const rightColX = pageWidth / 2 + 10;
    doc.setFont("helvetica", "bold");
    doc.setTextColor(33, 47, 61);
    doc.text("DETALLES DEL EVENTO", rightColX, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 50, 50);

    doc.text(`Tipo:`, rightColX, y + lineHeight);
    doc.text(tipoEvento, rightColX + 20, y + lineHeight);

    doc.text(`Invitados:`, rightColX, y + lineHeight * 2);
    doc.text(personas, rightColX + 20, y + lineHeight * 2);

    y += lineHeight * 3 + 4; // Espacio extra

    // 3. Servicios Base (Recuadro gris suave para diferenciarlos)
    doc.setFillColor(245, 247, 250);
    doc.rect(margin, y, pageWidth - (margin * 2), 20, 'F');

    doc.setFont("helvetica", "bold");
    doc.text("SERVICIOS BASE INCLUIDOS", margin + 5, y + 6);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);

    // Lista horizontal para ahorrar espacio vertical
    const baseServicesY = y + 13;
    doc.text("• Alquiler del Salón", margin + 5, baseServicesY);
    doc.text("• Sistema de Iluminación", margin + 60, baseServicesY);
    doc.text("• Grupo Electrógeno", margin + 115, baseServicesY);

    y += 28;

    // 4. Servicios Adicionales (2 Columnas)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(33, 47, 61);
    doc.text("SERVICIOS ADICIONALES SELECCIONADOS", margin, y);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9); // Letra pequeña para que entren muchos
    doc.setTextColor(50, 50, 50);

    if (items.length === 0) {
        doc.text("Ningún servicio adicional seleccionado.", margin, y);
        y += 10;
    } else {
        const startY = y;
        const colWidth = (pageWidth - (margin * 2)) / 2;
        const maxItemsPerCol = 22; // Ajustar según necesidad para forzar 1 hoja

        items.forEach((item, index) => {
            // Determinar columna (0 izquierda, 1 derecha)
            const col = Math.floor(index / maxItemsPerCol);

            // Si hay más de 2 columnas, por ahora no manejamos desborde complejo porque el req es 1 hoja.
            // Asumimos que no seleccionará 100 items. Con 2 cols x 25 items entran 50.
            if (col > 1) return;

            const x = margin + (col * colWidth);
            // Calcular posición Y relativa dentro de la columna
            const rowInCol = index % maxItemsPerCol;
            const currentY = startY + (rowInCol * 5); // 5mm de interlineado

            // Truncar nombre si es muy largo
            let nombreItem = item.nombre;
            if (nombreItem.length > 55) {
                nombreItem = nombreItem.substring(0, 52) + "...";
            }

            doc.text(`• ${nombreItem}`, x, currentY);

            // Actualizar Y solo si es la columna más larga (para saber dónde dibujar los totales despues)
            if (col === 0 && currentY > y) y = currentY;
            // Si tenemos col 1, el y máximo de la col 0 ya "marca" el final de la sección visualmente
            // pero necesitamos asegurarnos que 'y' quede debajo del bloque más largo.
            if (col === 1) {
                // Si la columna 2 es más larga (improbable por lógica de llenado), ajustamos y
                if (currentY > y) y = currentY;
            }
        });

        // Ajuste final de Y para salir de la lista
        // Si usamos columnas, 'y' quedó en el último item de la col 0 o 1. 
        // Forzamos un salto prudente basado en la cantidad items si es necesario.
        const rowsUsed = Math.ceil(items.length > maxItemsPerCol ? maxItemsPerCol : items.length);
        y = startY + (rowsUsed * 5) + 5;
    }

    // 5. Totales (Abajo fijo si es posible, o flotante pero pegado al final)
    // Para asegurar que entre en 1 hoja, vamos a dibujar una línea antes de los totales
    // Si 'y' está muy abajo (> 260mm), advertimos o ajustamos.

    // Espacio de seguridad para totales
    if (y > 250) {
        // Si nos pasamos, ni modo, solapará o cortará, pero intentamos que el usuario vea todo
    }

    y += 5;
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, y, pageWidth - margin, y);
    y += 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(33, 47, 61);

    // Total por persona
    doc.text(`Total por Persona:`, margin, y);
    doc.text(`${totalPersona}`, pageWidth - margin, y, null, null, "right");

    y += 8;

    // Total General (Resaltado)
    doc.setFillColor(240, 248, 255); // Fondo azul muy claro
    doc.roundedRect(margin, y - 5, pageWidth - (margin * 2), 14, 2, 2, 'F');

    doc.setTextColor(0, 86, 179);
    doc.setFontSize(14);
    doc.text(`TOTAL GENERAL:`, margin + 5, y + 4);
    doc.text(`${totalGeneral}`, pageWidth - margin - 5, y + 4, null, null, "right");

    // 6. Pie de página (Footer)
    // Lo posicionamos absoluto abajo para que siempre quede al final de la hoja A4
    const footerY = pageHeight - 15;

    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.setTextColor(120, 120, 120);
    const footerText = `Este presupuesto vence en 30 dias, hasta el dia ${fechaValidezStr}`;
    doc.text(footerText, pageWidth / 2, footerY, null, null, "center");

    // Guardar
    doc.save(`Presupuesto_${nombre.replace(/\s+/g, '_')}.pdf`);
}
