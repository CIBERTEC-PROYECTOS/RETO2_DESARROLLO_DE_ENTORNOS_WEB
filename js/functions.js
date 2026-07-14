function procesar() {
    let ruta = document.getElementById("ruta").value;
    let calidad = document.getElementById("calidad").value;
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let precioBoleto = 0;
    let importeCompra = 0;
    let importePagar = 0;
    let importeDescuento = 0;

    switch(calidad) {
        case "1":{
            precioBoleto = (ruta === "1") ? 45 : 38;
            break;
        }
        case "2":{
            precioBoleto = (ruta === "1") ? 35 : 33;
            break;
        }
        case "3":{
            precioBoleto = (ruta === "1") ? 30 : 28;
            break;
        }
    }
    importeCompra = calcularImporteCompra(precioBoleto,cantidad);
    importeDescuento = calcularDescuentoCalidadA(calidad,importeCompra,cantidad);
    importePagar = calcularImportePagar(importeCompra,importeDescuento);
    mostrarResultados(importeCompra,importeDescuento,importePagar);
}

function calcularImporteCompra(precioBoleto,cantidad) {
    return precioBoleto * cantidad;
}

function calcularDescuentoCalidadA(calidad,importeCompra,cantidad) {
    return (calidad === "1" && cantidad >= 5) ? importeCompra * 0.05 : 0;
}

function calcularImportePagar(importeCompra,importeDescuento) {
    return  importeCompra - importeDescuento;
}


function limpiar() {
    document.getElementById("cantidad").value = "";
    document.getElementById("ruta").value = "";
    document.getElementById("calidad").value = "";
    document.getElementById("importeCompra").innerText = "-";
    document.getElementById("importeDescuento").innerText = "-";
    document.getElementById("importePagar").innerText = "-";
    document.getElementById("importeTotal").innerText = "S/. 0.00";
}

function mostrarResultados(importeCompra,importeDescuento,importePagar) {
    document.getElementById("importeCompra").innerText = importeCompra.toFixed(2);
    document.getElementById("importeDescuento").innerText = importeDescuento.toFixed(2);
    document.getElementById("importePagar").innerText = importePagar.toFixed(2);
    document.getElementById("importeTotal").innerText = importePagar.toFixed(2);
}