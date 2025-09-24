let myChart, myChartStacked, breakevenChart, netoChart, netoLineChart, capitalChart, netoPieChart;
document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById("myChart");

   myChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
      datasets: [{
        label: "Operaciones realizadas",
        data: [0, 0, 0, 0, 0, 0],
        backgroundColor: "rgba(0, 0, 0, 1)",
        borderRadius: 8
      }]
    },
   options: {
    layout: {
    padding: {
    right: 20
  }
},
  plugins: {
    legend: { display: false },
    title: {
      display: true,
      font: { size: 14 },
      position: "top",
      textAlign: "left",
      color: "#111"
      
    },
    datalabels: {
      color: "#111",
      // no mostrar si el valor es 0
      display: function(context) {
      const val = context.dataset.data[context.dataIndex];
      return val !== 0 && val !== null && typeof val !== 'undefined';
      },
      anchor: "end",
      align: "end",
      offset: 4, // se separa un poco más arriba de la barra
      font: { size: 12, weight: "bold" },
      formatter: (value) => value
      
    }
  }
  ,
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: "#f0f0f0" } }
  }
},
    plugins: [ChartDataLabels] // 👈 activar plugin
  });

  // inputs
  const inputs = document.querySelectorAll(".realizadas");

  function actualizarGrafico() {
    const valores = Array.from(inputs).map(input => Number(input.value) || 0);
    myChart.data.datasets[0].data = valores;
    myChart.update();
   }

   inputs.forEach(input => {
    input.addEventListener("input", actualizarGrafico);
  });
});

//----------------------------------------------------------------------------------------------------------------------------
// grafico de barras Ganadoras vs Perdedoras
document.addEventListener("DOMContentLoaded", () => {
  const labels = ['Enero','Febrero','Marzo','Abril','Mayo','Junio'];
  (function(){
  const ctx = document.getElementById('myChartStacked').getContext('2d');
   myChartStacked = new Chart(ctx, {
    type:'bar',
    data:{
      labels,
      datasets:[
        { label:'Ganadoras', data:Array(6).fill(0), backgroundColor:'rgba(0,252,21,1)', borderRadius:4 },
        { label:'Perdedoras', data:Array(6).fill(0), backgroundColor:'rgba(255,0,0,1)', borderRadius:4 }
      ]
    },
    options:{
      responsive:true,
      layout: {
        // espacio extra arriba para que las datalabels no choquen con la leyenda
        padding: { top: 0, right: 0, bottom: 0, left: 0 }
      },
      plugins: {
        legend: { position:'top' },
        tooltip: { mode:'index', intersect:false },
        datalabels: {
          // mover la etiqueta fuera, encima de la barra
          anchor: 'end',
          align: 'start',
          offset: 6,
            
          clamp: true,
          // estilo de fondo para mejor contraste sobre elementos cercanos
          backgroundColor: 'rgba(255,255,255,0.9)',
          borderRadius: 4,
          padding: 6,
          font: { size: 12, weight: 'bold' },
          color: '#111',
          // no mostrar si el valor es 0
          display: function(context) {
            const val = context.dataset.data[context.dataIndex];
            return val !== 0 && val !== null && typeof val !== 'undefined';
          },
          
          formatter: function(value) {
            // formatea con separador de miles si corresponde
            if (typeof value === 'number') return value.toLocaleString();
            return value;
          }
          
        }
      },
      interaction:{ mode:'nearest', axis:'x', intersect:false },
      scales:{ 
        x:{ stacked:false }, 
        y:{ stacked:false, beginAtZero:true } 
      }
    },
    plugins: [ChartDataLabels]
  });

  function actualizar() {
    myChartStacked.data.datasets[0].data = Array.from(document.querySelectorAll('.input-dato.ganadoras')).map(i=>parseFloat(i.value)||0);
    myChartStacked.data.datasets[1].data = Array.from(document.querySelectorAll('.input-dato.perdedoras')).map(i=>parseFloat(i.value)||0);
    myChartStacked.update();
  }

  document.querySelectorAll('.input-dato.ganadoras, .input-dato.perdedoras')
    .forEach(input => input.addEventListener('input', actualizar));
})();

//----------------------------------------------------------------------------------------------------------------------------
  // Breakeven
(function(){
    const ctx = document.getElementById('breakevenChart').getContext('2d');
    breakevenChart = new Chart(ctx, {
      type:'bar',
      data:{
        labels,
        datasets:[{ label:'Breakeven', data:Array(6).fill(0), backgroundColor:'rgba(121, 121, 121, 0.57)', borderRadius:8 }]
      },
      options:{
        indexAxis:'y',
        responsive:true,
        plugins:{ 
        legend:{ display:false },

      datalabels: {
     color: '#111',
    font: {
    size: 12,
    weight: 'bold'
     },
    anchor: 'end',
    align: 'start',
    offset: 6,
    clamp: true, // evita que se salga del canvas
    formatter: (value) => {
    if (value === 0 || value == null) return ""; // no mostrar ceros
    return value.toLocaleString(); // separadores de miles
      }
    }

      },
        scales:{ x:{ beginAtZero:true, ticks:{ stepSize:1 } }, y:{ ticks:{ font:{ size:14 } } } }
      },
      plugins: [ChartDataLabels]    // 👈 activar el plugin
    });

    function actualizar() {
      breakevenChart.data.datasets[0].data = Array.from(document.querySelectorAll('.input-dato.breakeven')).map(i=>parseInt(i.value)||0);
      breakevenChart.update();
    }

    document.querySelectorAll('.input-dato.breakeven')
      .forEach(input => input.addEventListener('input', actualizar));
  })();
});


//----------------------------------------------------------------------------------------------------------------------------
// graficos de neto-ganancia y neto-perdida
document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById("netoPieChart").getContext("2d");

  netoPieChart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Ganancias", "Pérdidas"],
      datasets: [
        {
          data: [0, 0],
          backgroundColor: ["rgba(0, 255, 106, 1)", "rgba(255, 17, 0, 1)"],
          borderColor: ["#fff", "#fff"],
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive:true,
      plugins: {
        legend: {
          position: "bottom",
          labels: { font: { size: 14 } },
        },
        datalabels: {
          display: function(context) {
          const val = context.dataset.data[context.dataIndex];
          return val !== 0 && val !== null && typeof val !== 'undefined';
          },
          color: "#111",
          font: { size: 12, weight: "bold" },
          formatter: (value, context) => {
            const dataset = context.chart.data.datasets[0].data;
            const total = dataset.reduce((a, b) => a + b, 0);
            if (total === 0) return "0%"; // evitar NaN
            const percentage = ((value / total) * 100).toFixed(1) + "%";
            return `${value} (${percentage})`;
          },
        },
      },
    },
    plugins: [ChartDataLabels],
  });

  function actualizarnetoPieChart() {
    const ganancias = Array.from(document.querySelectorAll(".input-dato.neto-gan"))
      .reduce((sum, input) => sum + (parseFloat(input.value) || 0), 0);

    const perdidas = Array.from(document.querySelectorAll(".input-dato.neto-perd"))
      .reduce((sum, input) => sum + (parseFloat(input.value) || 0), 0);

    netoPieChart.data.datasets[0].data = [ganancias, perdidas];
    netoPieChart.update();
  }

  document.querySelectorAll(".input-dato.neto-gan, .input-dato.neto-perd")
    .forEach(input => input.addEventListener("input", actualizarnetoPieChart));
});


//----------------------------------------------------------------------------------------------------------------------------
// grafico de linea neto ganancias vs perdidas mes a mes
document.addEventListener("DOMContentLoaded", () => {
  const labels = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio"];
  (function () {
    const ctx = document.getElementById("netoChart").getContext("2d");
    netoChart = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          
          {
            label: "Neto Ganancias",
            data: Array(6).fill(0),
            borderColor: "rgba(0, 200, 83, 1)", // verde
            backgroundColor: "rgba(0, 200, 83, 0.1)",
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointRadius: 5,
            pointBackgroundColor: "rgba(0, 200, 83, 1)",
          },
          {
            label: "Neto Perdidas",
            data: Array(6).fill(0),
            borderColor: "rgba(244, 67, 54, 1)", // rojo
            backgroundColor: "rgba(244, 67, 54, 0.1)",
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointRadius: 5,
            pointBackgroundColor: "rgba(244, 67, 54, 1)",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: "top" },
          datalabels: {
               display: function(context) {
      const val = context.dataset.data[context.dataIndex];
      return val !== 0 && val !== null && typeof val !== 'undefined';
      },
            
            color: "#111",
            anchor: "end",
            align: "top",
            font: { size: 12, weight: "bold" },
            formatter: (value) => value,
          },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
      plugins: [ChartDataLabels],
    });

    // Función para actualizar datos desde inputs
    function actualizar() {
      const ganancias = Array.from(
        document.querySelectorAll(".input-dato.neto-gan")
      ).map((i) => parseFloat(i.value) || 0);

      const perdidas = Array.from(
        document.querySelectorAll(".input-dato.neto-perd")
      ).map((i) => parseFloat(i.value) || 0);

      netoChart.data.datasets[0].data = ganancias;
      netoChart.data.datasets[1].data = perdidas;
      netoChart.update();
    }

    // Vincular inputs
    document
      .querySelectorAll(".input-dato.neto-gan, .input-dato.neto-perd")
      .forEach((input) => input.addEventListener("input", actualizar));
  })();
});

//----------------------------------------------------------------------------------------------------------------------------
// evolucion neto mensual
document.addEventListener("DOMContentLoaded", () => {
  const ctx = document.getElementById("netoLineChart").getContext("2d");

  netoLineChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Ene", "Feb", "Mar", "Abr", "May", "Jun"],
      datasets: [
        {
          label: "Neto mensual",
          data: [0, 0, 0, 0, 0, 0], // arranca vacío
          borderColor: "rgba(33, 150, 243, 1)",
          backgroundColor: "rgba(33, 150, 243, 0.2)",
          fill: true,
          tension: 0.3, // suaviza la línea
          borderWidth: 2,
          pointBackgroundColor: "rgba(33, 150, 243, 1)",
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true, position: "top" },
        datalabels: {
          display: function(context) {
          const val = context.dataset.data[context.dataIndex];
          return val !== 0 && val !== null && typeof val !== 'undefined';
          },
          color: "#111",
          align: "top",
          font: { size: 12, weight: "bold" },
          formatter: (value) => value, // muestra el valor neto sobre el punto
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true, grid: { color: "#f0f0f0" } },
      },
    },
    plugins: [ChartDataLabels],
  });

  function actualizarNetoLineChart() {
    const ganancias = Array.from(document.querySelectorAll(".input-dato.neto-gan")).map(i => parseFloat(i.value) || 0);
    const perdidas  = Array.from(document.querySelectorAll(".input-dato.neto-perd")).map(i => parseFloat(i.value) || 0);

   const netos = ganancias.map((g, i) => parseFloat((g - (perdidas[i] || 0)).toFixed(2)));


    netoLineChart.data.datasets[0].data = netos;
    netoLineChart.update();

  }

  // Escuchar cambios en los inputs
  document.querySelectorAll(".input-dato.neto-gan, .input-dato.neto-perd")
    .forEach(input => input.addEventListener("input", actualizarNetoLineChart));
});

//----------------------------------------------------------------------------------------------------------------------------
// 💵 Evolución del Capital
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("capitalChart");
  if (!canvas) return console.error("No existe canvas con id 'capitalChart'");

  const ctx = canvas.getContext("2d");
  capitalChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["CI", "Ene", "Feb", "Mar", "Abr", "May", "Jun"],
      datasets: [{
        
        label: "Capital",
        data: [],
        borderColor: "rgba(50, 47, 104, 1)",
        backgroundColor: "rgba(124, 115, 89, 0.2)",
        fill: true,
        tension: 0.3,
        borderWidth: 2,
        pointBackgroundColor: "rgba(109, 98, 116, 1)",
        pointRadius: 4,
        pointHoverRadius: 6,
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true, position: "top" },
        datalabels: {
          color: "#111",
          align: "top",
          font: { size: 12, weight: "bold" },
          formatter: (value) => value,
        },
      },
      scales: {
        x: { grid: { display: false } },
        y: { beginAtZero: true, grid: { color: "#f0f0f0" } },
      },
    },
    // si usas ChartDataLabels, asegúrate de haber cargado la librería antes
    plugins: (typeof ChartDataLabels !== "undefined") ? [ChartDataLabels] : [],
  });

  const inputCapitalInicial = document.getElementById("capital");
  if (!inputCapitalInicial) console.warn("No existe input#capital; se usará 0 como capital inicial");

  function safeNumberFromInput(el) {
    // devuelve "" si el elemento no existe, para diferenciar 'vacío' de 0
    if (!el) return "";
    const raw = (el.value ?? "").toString().trim().replace(/,/g, "");
    return raw;
  }
 function ActualizarMesesCapital() {
  const mesSelect = document.getElementById("semestre");
  const semestre = mesSelect.value;

  const SemestreMeses = {
    S1: ["CI", "Ene","Feb","Mar","Abr","May","Jun"],
    S2: ["CI", "Jul","Ago","Sep","Oct","Nov","Dic"]
  };

  // Elegir la lista correspondiente
  const meses = SemestreMeses[semestre];

  // Actualizar labels del gráfico de capital
  if (capitalChart) {
    capitalChart.data.labels = meses;
    capitalChart.update();
  }
}
const semestreSelect = document.getElementById("semestre");
if (semestreSelect) {
  semestreSelect.addEventListener("change", ActualizarMesesCapital);
}


 function actualizarCapitalChart() {
  // Capital inicial (limpiamos comas)
  const ciRaw = safeNumberFromInput(inputCapitalInicial);
  const capitalInicial = ciRaw === "" ? 0 : (parseFloat(ciRaw) || 0);

  const capitales = [capitalInicial];
  let capitalActual = capitalInicial;

  const netoGanancias = document.querySelectorAll(".input-dato.neto-gan");
  const netoPerdidas = document.querySelectorAll(".input-dato.neto-perd");

  for (let i = 0; i < 6; i++) {
    const gRaw = safeNumberFromInput(netoGanancias[i]);
    const pRaw = safeNumberFromInput(netoPerdidas[i]);

    // Si ambos están vacíos -> detenemos la construcción (paso a paso)
    if (gRaw === "" && pRaw === "") break;

    // Si uno está vacío, lo tratamos como 0; si tiene valor, lo parseamos
    const netoGan = gRaw === "" ? 0 : (parseFloat(gRaw) || 0);
    const netoPerd = pRaw === "" ? 0 : (parseFloat(pRaw) || 0);

    capitalActual += netoGan - netoPerd;

    // redondear a 2 decimales
    capitalActual = parseFloat(capitalActual.toFixed(2));

    capitales.push(capitalActual);

  }

  capitalChart.data.datasets[0].data = capitales;
  capitalChart.update();
 }

  // Listeners: solo si existen los elementos
  if (inputCapitalInicial) inputCapitalInicial.addEventListener("input", actualizarCapitalChart);

  document.querySelectorAll(".input-dato.neto-gan, .input-dato.neto-perd")
    .forEach(input => input.addEventListener("input", actualizarCapitalChart));

  // llamada inicial por si ya hay valores en los inputs al cargar
  actualizarCapitalChart();
  ActualizarMesesCapital();

});
//----------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------
// hacer que cuando seleccione el option semestre se seleccione tambien los carst 
document.addEventListener("DOMContentLoaded", ()=>{ //espera a que la pagina termine de cargar el html antes de ejecutar el js para que no busque los elementos antes de que existan en el dom
  const semestreSelect = document.getElementById("semestre"); //busca el id <select id="semestre"> en el html y lo guarda en la variable semestreSelect asi podemos leer que opciones eligio el usuario 
  const cards = document.querySelectorAll(".cards-container .card h2"); // busca todos los <h2> que estan dentro del .cards-container .card. son los titulos de tus cards los que dicen mes1,mes2. el querySekectirAll devuelve una lista de esos elementos

  // meeses de cada semestre
  const semestreMeses = { //aqui guardamos los nombres de los meses de cada semestre en un objeto
    S1: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio"], // si selecciona "S1" usamos la lista de meses S1
    S2: ["Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",] // si selecciona "S2" usamos la lista de meses S2
  }; // es como un diccionario calve → valor

  // Funcion para actualizar titulos
  function actualizarTitulos() {
    const semestre = semestreSelect.value; //lee cual semestre se esta seleccionado S1 o S2 y se le asginda el valor a la variable semestre
    const meses = semestreMeses[semestre]; //busca en semestresMeses los nombres correctos

    cards.forEach((card, i) => { //recorre todos los titulos (cards.forEach) y cambia su texto a enero,febrero etc
      card.textContent = `📅 ${meses[i]}`; // el i es el indice (0 → Enero, 1 → Febrero, …).
    });
  }
 
  //evento al cambiar el select
  semestreSelect.addEventListener("change", actualizarTitulos); //cada vez que cambie el select se ejecuta la funcion automaticamente asi los nombres se actualizan al isntante

  //ejecutar una ves al cargar la pagina por defecto 
  actualizarTitulos(); //llamamos una ves a la funcion cuando la pagina carga para que desde el inicio los tituños esten correctos y no se queden como mes 1, mes2. mes2, etc

});
//----------------------------------------------------------------------------------------------------------------------------
//ahora actualizar los meses que salen debajo de los graficos 
document.addEventListener("DOMContentLoaded", () =>{
  const añoSelect = document.getElementById("año");
  const semestreSelect = document.getElementById("semestre");
  const corresponde = document.querySelectorAll(".MesAñoGrafico")

  function actualizarMeses() {
  const año = añoSelect.value;
  const semestre = semestreSelect.value;
  let texto;

  if(semestre === "S1") {
    texto = `Enero - Junio ${año}`;
  } else {
    texto = `Julio - Diciembre ${año}`;
  }

  corresponde.forEach(p => {
    p.textContent = texto; //cambia lo que el usuario ve dentro del <p> al valor de texto que definimos antes (Enero - Junio 2024 o Julio - Diciembre 2024).
  });
  }

  añoSelect.addEventListener("change", actualizarMeses); //.addEventListener("change", ...) escucha cualquier cambio que haga el usuario en ese select. "change" es el tipo de evento: ocurre cuando seleccionas un valor distinto. actualizarMeses es la función que se ejecuta cada vez que ocurre ese cambio.
  semestreSelect.addEventListener("change", actualizarMeses); //Cada vez que el usuario cambie de “Semestre 1” a “Semestre 2”, se ejecuta actualizarMeses() y actualiza los párrafos.
  actualizarMeses(); // para que se muestre bien al cargar Llamamos a la función una vez al inicio, cuando se carga la página. Esto asegura que los párrafos .MesAñoGrafico ya tengan el texto correcto según el valor actual de los selects, sin esperar a que el usuario haga un cambio.

});
//----------------------------------------------------------------------------------------------------------------------------
// actualizar los meses de los graficos chartsjs

document.addEventListener("DOMContentLoaded", () => {
  const semestreSelect = document.getElementById("semestre");

  const semestreMeses = { //Crea un objeto llamado semestreMeses que sirve como “diccionario” para saber qué meses corresponden a cada semestre. 
    S1: ["Ene","Feb","Mar","Abr","May","Jun"],
    S2: ["Jul","Ago","Sep","Oct","Nov","Dic"]
  };

  function actualizarLabelsGraficos() { //Define una función llamada actualizarLabelsGraficos. Esta función se va a encargar de cambiar los labels de los gráficos según el semestre seleccionado.
    const semestre = semestreSelect.value; // el valor de semestreselect lo guarda en la varibale semestre
    const meses = semestreMeses[semestre];//Usa el valor de semestre para obtener la lista de meses correspondientes desde el objeto semestreMeses. Por ejemplo, si semestre es "S1", mesesserá ["Ene","Feb","Mar","Abr","May","Jun"].

    [myChart, myChartStacked, breakevenChart, netoChart, netoLineChart].forEach(chart => { //recorre cada grafico que qeremos actualizar todos los q depende del semestre
      if (!chart) return; //Salta si el gráfico no está definido, para evitar errores.
      chart.data.labels = meses;//→ Cambia los labels del gráfico por la lista de meses correcta.
      chart.update(); //→ Actualiza el gráfico para que refleje los nuevos labels.
    });
  }

  semestreSelect.addEventListener("change", actualizarLabelsGraficos);//Agrega un “listener” al select. Cada vez que el usuario cambie el semestre, se ejecuta la función actualizarLabelsGraficos y los gráficos se actualizan automáticamente.

  // Inicializamos al cargar la página
  actualizarLabelsGraficos();//llamar la funcion al inicio 
});
//----------------------------------------------------------------------------------------------------------------------------
// empezar el calulo del resumen 
//----------------------------------------------------------------------------------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
  // Función general que calcula todos los totales
  function actualizarTotales() {
    const todasRealizadas = document.querySelectorAll(".realizadas");
    const todasGanadoras = document.querySelectorAll(".ganadoras");
    const todasPerdedoras = document.querySelectorAll(".perdedoras");
    const todasBreakeven = document.querySelectorAll(".breakeven");
    const todasNetoGanadoras = document.querySelectorAll(".neto-gan");
    const todasNetoPerdedoras = document.querySelectorAll(".neto-perd");
    
    

    let totalRealizadas = 0, totalGanadoras = 0, totalPerdedoras = 0, totalBreakeven = 0, totalNetoGanadoras =0, totalNetoPerdedoras =0;

    todasRealizadas.forEach(input => totalRealizadas += Number(input.value) || 0);
    todasGanadoras.forEach(input => totalGanadoras += Number(input.value) || 0);
    todasPerdedoras.forEach(input => totalPerdedoras += Number(input.value) || 0);
    todasBreakeven.forEach(input => totalBreakeven += Number(input.value) || 0);
    todasNetoGanadoras.forEach(input => totalNetoGanadoras += Number(input.value) || 0);
    todasNetoPerdedoras.forEach(input =>  totalNetoPerdedoras += Number(input.value) ||0);

    const netoTotal = (totalNetoGanadoras - totalNetoPerdedoras).toFixed(2);

    document.getElementById("total-realizadas").innerHTML = `<p>operaciones realizadas: ${totalRealizadas}</p>`;
    document.getElementById("total-ganadoras").innerHTML = `<p>operaciones ganadoras: ${totalGanadoras}</p>`;
    document.getElementById("total-perdedoras").innerHTML = `<p>operaciones perdidas: ${totalPerdedoras}</p>`;
    document.getElementById("total-breakeven").innerHTML = `<p>operaciones en breakeven: ${totalBreakeven}</p>`;
    document.getElementById("total-neto-ganadoras").innerHTML = `<p>neto de las ganancias: + ${totalNetoGanadoras.toFixed(2)} $</p>`;
    document.getElementById("total-neto-perdedoras").innerHTML = `<p>neto de las perdidas: - ${totalNetoPerdedoras.toFixed(2)} $</p>`;
    document.getElementById("total-neto").innerHTML = `<p>margen Neto total: ${netoTotal > 0 ? '+' : ''}${netoTotal} $</p>`;
  }

  // Llamar al cargar la página
  actualizarTotales();

  // Actualizar al cambiar cualquier input
  const inputs = document.querySelectorAll(".realizadas, .ganadoras, .perdedoras, .breakeven, .neto-gan, .neto-perd");
  inputs.forEach(input => input.addEventListener("input", actualizarTotales));
});

//----------------------------------------------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------------------------------------------
//tasa de aciertos,fracaso,breakeven
window.addEventListener("DOMContentLoaded", () => {
  function actualizarTasas() {
    const realizadas = document.querySelectorAll(".realizadas");
    const ganadoras = document.querySelectorAll(".ganadoras");
    const perdedoras = document.querySelectorAll(".perdedoras");
    const breakeven = document.querySelectorAll(".breakeven");

    let totalRealizadas = 0, totalGanadoras = 0, totalPerdedoras = 0, totalBreakeven = 0;

    realizadas.forEach(input => totalRealizadas += Number(input.value) || 0);
    ganadoras.forEach(input => totalGanadoras += Number(input.value) || 0);
    perdedoras.forEach(input => totalPerdedoras += Number(input.value) || 0);
    breakeven.forEach(input => totalBreakeven += Number(input.value) || 0);

    // Calcular tasas
    const tasaAciertos = totalRealizadas > 0 ? ((totalGanadoras / totalRealizadas) * 100).toFixed(2) : 0;
    const tasaFracaso = totalRealizadas > 0 ? ((totalPerdedoras / totalRealizadas) * 100).toFixed(2) : 0;
    const tasaBreakeven = totalRealizadas > 0 ? ((totalBreakeven / totalRealizadas) * 100).toFixed(2) : 0;

    // Mostrar tasas
    document.getElementById("resultado-tasa").innerHTML = `<p>Tasa de aciertos: ${tasaAciertos}%</p>`;
    document.getElementById("tasa-fracaso").innerHTML = `<p>Tasa de fracasos: ${tasaFracaso}%</p>`;
    document.getElementById("tasa-breakeven").innerHTML = `<p>Tasa breakeven: ${tasaBreakeven}%</p>`;
  }

  // Ejecutar al cargar
  actualizarTasas();

  // Actualizar cada vez que cambie cualquier input
  const inputs = document.querySelectorAll(".realizadas, .ganadoras, .perdedoras, .breakeven");
  inputs.forEach(input => input.addEventListener("input", actualizarTasas));
});
//----------------------------------------------------------------------------------------------------------------------------
// Variables globales
let AvgWin = 0;
let avgLoss = 0;

//---------------------------------------------
// Avg Win
function CalcularAvgWin() {
  const Ganancias = Array.from(document.querySelectorAll(".neto-gan"))
    .map(input => parseFloat(input.value.replace(',', '.')) || 0);
  const ganadoras = Array.from(document.querySelectorAll(".ganadoras"))
    .map(input => parseFloat(input.value) || 0);

  const Sumganancias = Ganancias.reduce((acc, value) => acc + value, 0);
  const totalGanadoras = ganadoras.reduce((acc, value) => acc + value, 0);

  AvgWin = totalGanadoras > 0 ? Sumganancias / totalGanadoras : 0;

  document.getElementById("avg-win").innerHTML = `<p>Avg Win: ${AvgWin.toFixed(2)} $</p>`;
  CalcularRatio(); // recalcular ratio
}

//---------------------------------------------
// Avg Loss
function CalcularAvgLoss() {
  const perdidas = Array.from(document.querySelectorAll(".neto-perd"))
    .map(i => parseFloat(i.value.replace(',', '.')) || 0);
  const perdedoras = Array.from(document.querySelectorAll(".perdedoras"))
    .map(i => parseFloat(i.value) || 0);

  const totalPerdidas = perdidas.reduce((acc, v) => acc + v, 0);
  const totalPerdedoras = perdedoras.reduce((acc, v) => acc + v, 0);

  avgLoss = totalPerdedoras > 0 ? totalPerdidas / totalPerdedoras : 0;

  document.getElementById("avg-loss").innerHTML = `<p>Avg Loss: ${avgLoss.toFixed(2)} $</p>`;
  CalcularRatio(); // recalcular ratio
}

//---------------------------------------------
// Ratio
function CalcularRatio() {
  if (avgLoss === 0) {
    document.getElementById("ratio").innerHTML = `<p>Ratio: datos insuficientes </p>`;
    return;
  }
  const Ratio = AvgWin / Math.abs(avgLoss);
  document.getElementById("ratio").innerHTML = `<p>Ratio: ${Ratio.toFixed(2)}</p>`;
}

//---------------------------------------------
// Listeners
document.addEventListener("DOMContentLoaded", () => {
  CalcularAvgWin();
  CalcularAvgLoss();
  CalcularRatio();
  CalcularExpectancy(); // <-- añadir aquí

  const inputs = document.querySelectorAll(".neto-gan, .ganadoras, .neto-perd, .perdedoras");
  inputs.forEach(input => input.addEventListener("input", () => {
    CalcularAvgWin();
    CalcularAvgLoss();
    CalcularExpectancy(); // <-- añadir aquí
  }));
});
//----------------------------------------------------------------------------------------------------------------------------
// expentancy
function CalcularExpectancy() {
  const realizadas = Array.from(document.querySelectorAll(".realizadas"))
    .map(i => parseFloat(i.value) || 0);
  const ganadoras = Array.from(document.querySelectorAll(".ganadoras"))
    .map(i => parseFloat(i.value) || 0);
  const perdedoras = Array.from(document.querySelectorAll(".perdedoras"))
    .map(i => parseFloat(i.value) || 0);

  const totalRealizadas = realizadas.reduce((a, b) => a + b, 0);
  const totalGanadoras = ganadoras.reduce((a, b) => a + b, 0);
  const totalPerdedoras = perdedoras.reduce((a, b) => a + b, 0);

  if (totalRealizadas === 0) {
    document.getElementById("expectancy").innerHTML = `<p>Expectancy: datos insuficientes</p>`;
    return;
  }

  const Pwin = totalGanadoras / totalRealizadas;
  const Ploss = totalPerdedoras / totalRealizadas;

  const expectancy = (Pwin * AvgWin) - (Ploss * Math.abs(avgLoss));

  document.getElementById("expectancy").innerHTML = `<p>Expectancy: ${expectancy.toFixed(2)} $</p>`;
}
//----------------------------------------------------------------------------------------------------------------------------
// porcentajes sobre capital
function CalcularPorcentaje() {
  const capitalInicial = parseFloat(document.getElementById("capital").value) || 0;

  // Sumar ganancias y pérdidas
  const totalGanancias = Array.from(document.querySelectorAll(".neto-gan")).reduce(
    (acc, input) => acc + (parseFloat(input.value) || 0),
    0
  );
  const totalPerdidas = Array.from(document.querySelectorAll(".neto-perd")).reduce(
    (acc, input) => acc + (parseFloat(input.value) || 0),
    0
  );

  // Capital final y crecimiento
  const capitalFinal = capitalInicial + totalGanancias - totalPerdidas;
  const porcentajeCrecimiento =
    capitalInicial > 0 ? ((capitalFinal - capitalInicial) / capitalInicial) * 100 : 0;

  // Mostrar resultado en el HTML
  const resultado = document.getElementById("crecimiento-porcentaje");
  resultado.textContent = `📈 Crecimiento: ${porcentajeCrecimiento.toFixed(2)}%`;

  // Cambiar color si es positivo o negativo
  resultado.style.color = porcentajeCrecimiento >= 0 ? "green" : "red";
}

// 🔁 Detectar cambios automáticos en todos los inputs
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".input-dato, #capital").forEach(input => {
    input.addEventListener("input", CalcularPorcentaje);
  });
});



//----------------------------------------------------------------------------------------------------------------------------
// drawdown
function calcularDrawdown() {
  const capitalInicial = parseFloat(document.getElementById("capital").value) || 0;

  const capitalFinalMeses = Array.from(document.querySelectorAll(".input-dato.neto-gan")).map((input, i) => {
    const netoGan = parseFloat(input.value) || 0;
    const netoPer = parseFloat(document.querySelectorAll(".input-dato.neto-perd")[i].value) || 0;
    return netoGan - netoPer;
  });

  let capitalActual = capitalInicial;
  let picoMaximo = capitalInicial;
  let capitalMinimo = capitalInicial;

  capitalFinalMeses.forEach(mes => {
    capitalActual += mes;
    if (capitalActual > picoMaximo) picoMaximo = capitalActual;
    if (capitalActual < capitalMinimo) capitalMinimo = capitalActual;
  });

  const drawdownDolares = picoMaximo - capitalMinimo;
  const drawdownPorcentaje = (drawdownDolares / picoMaximo) * 100;
  const capitalFinal = capitalActual;

  document.getElementById("drawdown").innerHTML = `
     Capital inicial: $${capitalInicial.toFixed(2)} <br>
     Pico máximo: $${picoMaximo.toFixed(2)} <br>
     Capital mínimo después del pico: $${capitalMinimo.toFixed(2)} <br>
     Drawdown en dólares: $${drawdownDolares.toFixed(2)} <br>
     Drawdown en porcentaje: ${drawdownPorcentaje.toFixed(2)}% <br>
     Capital final: $${capitalFinal.toFixed(2)}
  `;
}

// Ejecuta automáticamente al cargar
window.addEventListener("load", calcularDrawdown);

// También se puede recalcular al cambiar cualquier input
document.querySelectorAll(".input-dato").forEach(input => {
  input.addEventListener("input", calcularDrawdown);
});

//=========================================================== resumen final=========================================================================================
// ---------- Utils ----------
// ======= Utils (mejorado) =======
// ---------- Utils (mejorado para incluir stats) ----------
function createCard(title, value) {
  const div = document.createElement('div');
  div.className = 'res-card';
  div.innerHTML = `<h4>${title}</h4><p>${value}</p>`;
  return div;
}

function chartToImageElementSafe(chart) {
  try {
    if (!chart || typeof chart.toBase64Image !== 'function') return null;
    const img = new Image();
    img.src = chart.toBase64Image();
    img.style.maxWidth = '100%';
    img.className = 'chart-export-img';
    return img;
  } catch (e) {
    console.warn('No se pudo convertir chart a imagen:', e);
    return null;
  }
}

// recalcula totales desde los inputs (fallback si los elementos visibles no contienen nada)
function recomputeTotalsFromInputs() {
  const todasRealizadas = document.querySelectorAll(".realizadas");
  const todasGanadoras = document.querySelectorAll(".ganadoras");
  const todasPerdedoras = document.querySelectorAll(".perdedoras");
  const todasBreakeven = document.querySelectorAll(".breakeven");
  const todasNetoGanadoras = document.querySelectorAll(".neto-gan");
  const todasNetoPerdedoras = document.querySelectorAll(".neto-perd");

  const sum = (nodeList) => Array.from(nodeList).reduce((a, i) => a + (parseFloat(i.value) || 0), 0);
  const sumInt = (nodeList) => Array.from(nodeList).reduce((a, i) => a + (parseInt(i.value) || 0), 0);

  const totalRealizadas = sumInt(todasRealizadas);
  const totalGanadoras = sumInt(todasGanadoras);
  const totalPerdedoras = sumInt(todasPerdedoras);
  const totalBreakeven = sumInt(todasBreakeven);
  const totalNetoGanadoras = sum(todasNetoGanadoras);
  const totalNetoPerdedoras = sum(todasNetoPerdedoras);

  // tasas
  const tasaAciertos = totalRealizadas > 0 ? ((totalGanadoras / totalRealizadas) * 100).toFixed(2) : '0.00';
  const tasaFracaso = totalRealizadas > 0 ? ((totalPerdedoras / totalRealizadas) * 100).toFixed(2) : '0.00';
  const tasaBreakeven = totalRealizadas > 0 ? ((totalBreakeven / totalRealizadas) * 100).toFixed(2) : '0.00';

  // avgWin / avgLoss (proteger división por 0)
  const avgWin = totalGanadoras > 0 ? (totalNetoGanadoras / totalGanadoras) : 0;
  const avgLoss = totalPerdedoras > 0 ? (totalNetoPerdedoras / totalPerdedoras) : 0;

  // expectancy
  const Pwin = totalRealizadas > 0 ? (totalGanadoras / totalRealizadas) : 0;
  const Ploss = totalRealizadas > 0 ? (totalPerdedoras / totalRealizadas) : 0;
  const expectancy = (Pwin * avgWin) - (Ploss * Math.abs(avgLoss));

  // crecimiento %
  const capitalInicial = parseFloat(document.getElementById("capital")?.value || 0) || 0;
  const capitalFinal = capitalInicial + totalNetoGanadoras - totalNetoPerdedoras;
  const crecimiento = capitalInicial > 0 ? ((capitalFinal - capitalInicial) / capitalInicial) * 100 : 0;

  return {
    totalRealizadas, totalGanadoras, totalPerdedoras, totalBreakeven,
    totalNetoGanadoras, totalNetoPerdedoras,
    tasaAciertos, tasaFracaso, tasaBreakeven,
    avgWin, avgLoss, expectancy,
    crecimiento: crecimiento.toFixed(2)
  };
}

// ======= Build resumen robusto =======
// ---------- Calcula drawdown desde los inputs para el resumen ----------
function computeDrawdownFromInputs() {
  const capitalInicial = parseFloat(document.getElementById("capital")?.value) || 0;

  const netoGans = Array.from(document.querySelectorAll(".input-dato.neto-gan"))
    .map(i => parseFloat(i.value) || 0);
  const netoPerds = Array.from(document.querySelectorAll(".input-dato.neto-perd"))
    .map(i => parseFloat(i.value) || 0);

  const deltas = netoGans.map((g, i) => g - (netoPerds[i] || 0));

  let capitalActual = capitalInicial;
  let picoMaximo = capitalInicial;
  let capitalMinimo = capitalInicial;

  for (let delta of deltas) {
    capitalActual += delta;
    if (capitalActual > picoMaximo) picoMaximo = capitalActual;
    if (capitalActual < capitalMinimo) capitalMinimo = capitalActual;
  }

  const drawdownDolares = picoMaximo - capitalMinimo;
  const drawdownPorcentaje = picoMaximo > 0 ? (drawdownDolares / picoMaximo) * 100 : 0;
  const capitalFinal = capitalActual;

  return {
    capitalInicial,
    picoMaximo,
    capitalMinimo,
    drawdownDolares,
    drawdownPorcentaje,
    capitalFinal
  };
}

function buildResumenExportArea() {
  const area = document.getElementById('resumenExportArea');
  if (!area) {
    console.warn('No existe #resumenExportArea en el DOM');
    return;
  }
  area.innerHTML = '';

  // obtener año y semestre seleccionados
  const anioSeleccionado = document.getElementById('año')?.value || 'N/A';
  const semestreSeleccionado = document.getElementById('semestre')?.value || 'N/A';

  // mostrarlo al inicio del resumen
  area.appendChild(createCard('Año', anioSeleccionado));
  area.appendChild(createCard('Semestre', semestreSeleccionado));

  // función para leer valores desde el DOM o usar fallback
  function readOrFallback(id, fallbackStr = '') {
    const el = document.getElementById(id);
    const txt = el ? (el.innerText || el.textContent || '').trim() : '';
    return txt === '' ? fallbackStr : txt;
  }

  const fallbackTotals = recomputeTotalsFromInputs();

  // Extraer / formatear los valores
  const totalRealizadas = readOrFallback('total-realizadas', fallbackTotals.totalRealizadas).replace(/^.*?:\s*/, '');
  const totalGanadoras = readOrFallback('total-ganadoras', fallbackTotals.totalGanadoras).replace(/^.*?:\s*/, '');
  const totalPerdedoras = readOrFallback('total-perdedoras', fallbackTotals.totalPerdedoras).replace(/^.*?:\s*/, '');
  const totalBreakeven = readOrFallback('total-breakeven', fallbackTotals.totalBreakeven).replace(/^.*?:\s*/, '');
  const netoGan = readOrFallback('total-neto-ganadoras', `+${fallbackTotals.totalNetoGanadoras}`).replace(/^.*?:\s*/, '');
  const netoPer = readOrFallback('total-neto-perdedoras', `-${fallbackTotals.totalNetoPerdedoras}`).replace(/^.*?:\s*/, '');
  const netoTotalText = readOrFallback('total-neto', (fallbackTotals.totalNetoGanadoras - fallbackTotals.totalNetoPerdedoras).toFixed(2)).replace(/^.*?:\s*/, '');

  // header fecha
  const gridHeader = document.createElement('div');
  gridHeader.style.gridColumn = '1 / -1';
  gridHeader.style.textAlign = 'right';
  gridHeader.style.fontSize = '12px';
  gridHeader.style.opacity = '0.8';
  gridHeader.textContent = `Generado: ${new Date().toLocaleString()}`;
  area.appendChild(gridHeader);

  // Totales y drawdown
  const totals = [
    ['Operaciones realizadas', totalRealizadas],
    ['Operaciones ganadoras', totalGanadoras],
    ['Operaciones perdidas', totalPerdedoras],
    ['Breakeven', totalBreakeven],
    ['Neto Ganancias (total)', netoGan],
    ['Neto Perdidas (total)', netoPer],
    ['Neto total', netoTotalText]
  ];

  const dd = computeDrawdownFromInputs();
  const drawdownCards = [
    ['Capital inicial', `$${dd.capitalInicial.toFixed(2)}`],
    ['Pico máximo', `$${dd.picoMaximo.toFixed(2)}`],
    ['Capital mínimo después del pico', `$${dd.capitalMinimo.toFixed(2)}`],
    ['Drawdown (USD)', `$${dd.drawdownDolares.toFixed(2)}`],
    ['Drawdown (%)', `${dd.drawdownPorcentaje.toFixed(2)}%`],
    ['Capital final', `$${dd.capitalFinal.toFixed(2)}`]
  ];

  totals.concat(drawdownCards).forEach(([title, value]) => area.appendChild(createCard(title, value)));

  // Tasas y métricas
  const metrics = [
    ['Tasa de aciertos', readOrFallback('resultado-tasa', `${fallbackTotals.tasaAciertos}%`)],
    ['Tasa fracasos', readOrFallback('tasa-fracaso', `${fallbackTotals.tasaFracaso}%`)],
    ['Tasa breakeven', readOrFallback('tasa-breakeven', `${fallbackTotals.tasaBreakeven}%`)],
    ['Avg Win', readOrFallback('avg-win', fallbackTotals.avgWin.toFixed(2))],
    ['Avg Loss', readOrFallback('avg-loss', fallbackTotals.avgLoss.toFixed(2))],
    ['Ratio', fallbackTotals.avgLoss === 0 ? 'datos insuficientes' : (fallbackTotals.avgWin / Math.abs(fallbackTotals.avgLoss)).toFixed(2)],
    ['Expectancy', readOrFallback('expectancy', fallbackTotals.expectancy.toFixed(2))],
    ['Crecimiento', readOrFallback('crecimiento-porcentaje', `${fallbackTotals.crecimiento}%`)]
  ];

  metrics.forEach(([title, value]) => area.appendChild(createCard(title, value)));

  // Charts
  const charts = [
    { obj: typeof myChart !== 'undefined' ? myChart : null, title: 'Operaciones realizadas' },
    { obj: typeof myChartStacked !== 'undefined' ? myChartStacked : null, title: 'Ganadoras vs Perdedoras' },
    { obj: typeof breakevenChart !== 'undefined' ? breakevenChart : null, title: 'Breakeven' },
    { obj: typeof netoPieChart !== 'undefined' ? netoPieChart : null, title: 'Neto Ganancias vs Perdidas (Pie)' },
    { obj: typeof netoChart !== 'undefined' ? netoChart : null, title: 'Neto (line)' },
    { obj: typeof netoLineChart !== 'undefined' ? netoLineChart : null, title: 'Neto mensual' },
    { obj: typeof capitalChart !== 'undefined' ? capitalChart : null, title: 'Evolución capital' }
  ];

  const chartsContainer = document.createElement('div');
  chartsContainer.style.display = 'grid';
  chartsContainer.style.gridTemplateColumns = charts.length === 1 ? '1fr' : 'repeat(2, 1fr)';
  chartsContainer.style.gap = '20px';
  chartsContainer.style.width = '100%';
  chartsContainer.style.boxSizing = 'border-box';
  chartsContainer.style.marginTop = '20px';
  area.appendChild(chartsContainer);

  charts.forEach((ch, index) => {
    const cont = document.createElement('div');
    chartsContainer.style.width = '100%';
    cont.className = 'res-chart';
    cont.style.border = '1px solid #ccc';
    cont.style.padding = '10px';
    cont.style.display = 'flex';
    cont.style.flexDirection = 'column';
    cont.style.alignItems = 'stretch';
    cont.style.justifyContent = 'flex-start';
    cont.style.minHeight = '350px';
    cont.style.width = '469px';
    cont.style.boxSizing = 'border-box';
    

    const title = document.createElement('h4');
    title.textContent = ch.title;
    title.style.margin = '0 0 10px 0';
    title.style.fontSize = '13px';
    title.style.textAlign = 'center';
    cont.appendChild(title);

    if (ch.obj) {
      const img = chartToImageElementSafe(ch.obj);
      if (img) {

        img.style.width = '100%';
        img.style.height = '300px';
        img.style.objectFit = 'contain';
        cont.appendChild(img);
        
        
      } else {
        cont.innerHTML += `<p style="font-size:12px;color:#666">No se pudo generar imagen</p>`;
      }
    } else {
      cont.innerHTML += `<p style="font-size:12px;color:#666">Gráfico no disponible</p>`;
    }
      // Últimos gráficos que deben ocupar toda la fila
    if (index >= 4) { // gráficos 5,6,7 (indices 4,5,6)
      cont.style.gridColumn = '1 / -1';
      cont.style.width = '1000px';
      cont.style.maxWidth = '800px';
      cont.style.margin = '0 auto'; // centrar
      cont.style.minHeight = '100%'; // o el que necesites

    }
    // Último impar ocupa toda la fila
    if (charts.length % 2 !== 0 && index === charts.length - 1) {
      cont.style.gridColumn = '1 / -1';
      
    }if (index === 6) { // gráfico 7
      cont.style.width = '1000px';
      cont.style.maxWidth = '800px';
      cont.style.margin = '0 auto'; // centrar
      cont.style.minHeight = '100%'; // o el que necesites
      
      

    }


    chartsContainer.appendChild(cont);
  });

  
}


// ====== attachResumenListeners seguro y con logs ======
(function attachResumenListenersSafe() {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('[init] attachResumenListenersSafe');

    const modal = document.getElementById('resumenModal');
    const btnOpen = document.getElementById('btnOpenResumen');
    const btnClose = document.getElementById('closeResumen');
    const btnDownload = document.getElementById('btnDownloadResumen');
    const btnDownloadInside = document.getElementById('btnDownloadResumenInside');

    // helpers seguros
    const safeBuild = () => {
      try {
        buildResumenExportArea();
      } catch (e) {
        console.error('Error en buildResumenExportArea():', e);
      }
    };

    const safeDownload = () => {
      try {
        if (typeof descargarResumenImagen === 'function') {
          descargarResumenImagen();
        } else {
          console.warn('descargarResumenImagen no definida');
          alert('Función de descarga no disponible. Revisa consola.');
        }
      } catch (e) {
        console.error('Error en descargarResumenImagen():', e);
      }
    };

    if (!btnOpen) console.warn('btnOpenResumen NO existe en el DOM');
    if (!btnClose) console.warn('closeResumen NO existe en el DOM');
    if (!btnDownload) console.warn('btnDownloadResumen NO existe en el DOM');
    if (!btnDownloadInside) console.warn('btnDownloadResumenInside NO existe en el DOM');

    if (btnOpen) {
      btnOpen.addEventListener('click', (e) => {
        console.log('btnOpenResumen click');
        safeBuild();
        if (modal) modal.setAttribute('aria-hidden', 'false');
      });
    }

    if (btnClose) {
      btnClose.addEventListener('click', () => {
        console.log('closeResumen click');
        if (modal) modal.setAttribute('aria-hidden', 'true');
      });
    }

    if (btnDownload) {
      btnDownload.addEventListener('click', (e) => {
        console.log('btnDownloadResumen click');
        safeBuild();
        safeDownload();
      });
    }

    if (btnDownloadInside) {
      btnDownloadInside.addEventListener('click', (e) => {
        console.log('btnDownloadResumenInside click');
        safeDownload();
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
      });
    }

    console.log('[ready] listeners attached (safe)');
  });
})();



//=====================================================descargar===================================================================================================
function descargarResumenImagen() {
  const area = document.getElementById('resumenExportArea');
  if (!area) return alert('No hay área de resumen para descargar');

  html2canvas(area).then(canvas => {
    const link = document.createElement('a');
    link.download = 'resumen.png';
    link.href = canvas.toDataURL();
    link.click();
  }).catch(e => console.error('Error al generar imagen:', e));
}
