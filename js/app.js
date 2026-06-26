/* =================================================================
         MAPA DEL ESTILO TERAPÉUTICO — ALMA Y MENTE
         App de autoconocimiento clínico para terapeutas.
         Un solo archivo HTML + CSS + JS. Sin frameworks.
         ================================================================= */

      (function(){
        "use strict";

        /* ---------------------------------------------------------------
           3. ESTADO Y PERSISTENCIA
           --------------------------------------------------------------- */
        const STORAGE_KEY = "almaYMente_mapaEstilo_v1";

        function defaultState(){
          return {
            step: "intro",            // intro | form | instructions | quiz | results
            userInfo: { nombre:"", correo:"", profesion:"", pais:"", experiencia:"", fecha:"" },
            currentQuestion: 0,
            answers: new Array(QUESTIONS.length).fill(null),
            optionOrder: null         // se genera al iniciar el examen
          };
        }

        let state = loadState() || defaultState();
        let restartConfirmPending = false; // UI-only flag; not persisted, never survives a reset

        function saveState(){
          try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
          catch(e){ /* almacenamiento no disponible: continuamos sin persistencia */ }
        }
        function loadState(){
          try{
            const raw = localStorage.getItem(STORAGE_KEY);
            if(!raw) return null;
            const parsed = JSON.parse(raw);
            if(!parsed || !Array.isArray(parsed.answers) || parsed.answers.length !== QUESTIONS.length) return null;
            return parsed;
          }catch(e){ return null; }
        }
        function resetState(){
          try{ localStorage.removeItem(STORAGE_KEY); }catch(e){}
          state = defaultState();
          render();
        }

        /* ---------------------------------------------------------------
           4. UTILIDADES
           --------------------------------------------------------------- */
        function escapeHTML(str){
          return String(str || "").replace(/[&<>"']/g, function(c){
            return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c];
          });
        }

        function shuffledIndices(n){
          const arr = Array.from({length:n}, function(_,i){ return i; });
          for(let i=arr.length-1; i>0; i--){
            const j = Math.floor(Math.random()*(i+1));
            const tmp = arr[i]; arr[i]=arr[j]; arr[j]=tmp;
          }
          return arr;
        }

        function ensureOptionOrder(){
          if(!state.optionOrder){
            state.optionOrder = QUESTIONS.map(function(q){ return shuffledIndices(q.options.length); });
            saveState();
          }
        }

        function getDisplayOptions(qIndex){
          const q = QUESTIONS[qIndex];
          const order = state.optionOrder[qIndex];
          return order.map(function(origIdx){ return q.options[origIdx]; });
        }

        function todayFormatted(){
          try{
            return new Date().toLocaleDateString("es-ES", { year:"numeric", month:"long", day:"numeric" });
          }catch(e){
            return new Date().toLocaleDateString();
          }
        }

        /* ---------------------------------------------------------------
           5. CÁLCULO DE RESULTADOS
           --------------------------------------------------------------- */
        function calculateResults(){
          const scores = { SAFE:0, CLEAR:0, DEEP:0, CHANGE:0, CALM:0 };
          state.answers.forEach(function(profile){
            if(profile) scores[profile] += 2; // cada respuesta suma 2 puntos al perfil principal de la opción
          });
          const total = Object.values(scores).reduce(function(a,b){ return a+b; }, 0) || 1;
          const percentages = {};
          PROFILE_ORDER.forEach(function(p){ percentages[p] = Math.round((scores[p]/total)*100); });

          const sorted = PROFILE_ORDER.slice().sort(function(a,b){ return scores[b]-scores[a]; });
          const isTie = scores[sorted[0]] === scores[sorted[1]];

          return {
            scores: scores,
            percentages: percentages,
            sorted: sorted,
            primary: sorted[0],
            secondary: sorted[1],
            isTie: isTie
          };
        }

        /* ---------------------------------------------------------------
           6. RENDER — pantalla por pantalla
           --------------------------------------------------------------- */
        const app = document.getElementById("app");

        function render(){
          let html = "";
          if(state.step === "intro") html = screenIntro();
          else if(state.step === "form") html = screenForm();
          else if(state.step === "instructions") html = screenInstructions();
          else if(state.step === "quiz") html = screenQuiz();
          else if(state.step === "results") html = screenResults();
          app.innerHTML = html;
          afterRender();
        }

        function screenIntro(){
          return `
            <div class="wordmark">Alma y Mente</div>
            <div class="card">
              <h1 class="intro-title">Mapa del Estilo Terapéutico<br>Alma y Mente</h1>
              <p class="intro-sub">Descubre qué experiencia terapéutica generas con más naturalidad en tus pacientes.</p>
              <div class="divider"></div>
              <div class="intro-body">
                <p>Todos los terapeutas tienen una forma particular de acompañar. Algunos hacen que el paciente se sienta seguro desde el primer momento. Otros ayudan a ordenar el caos. Otros llegan a la raíz de lo que ocurre. Otros impulsan cambios concretos. Y otros transmiten una calma que ayuda al paciente a volver a sí mismo.</p>
                <p>Este ejercicio no busca decir si eres buen o mal terapeuta. Busca ayudarte a reconocer tus fortalezas naturales y las competencias que pueden seguir potenciando tu práctica.</p>
                <p><strong>Instrucciones:</strong> Lee cada escena y marca la opción que más se parece a lo que normalmente haces primero en sesión. No respondas lo que crees que deberías hacer. Responde desde tu forma real de trabajar.</p>
              </div>
              <div class="center" style="margin-top:28px;">
                <button class="btn btn-primary" data-action="go-form">Comenzar</button>
              </div>
            </div>`;
        }

        function screenForm(){
          const u = state.userInfo;
          return `
            <div class="wordmark">Alma y Mente</div>
            <div class="card">
              <span class="eyebrow">Antes de comenzar</span>
              <h2 style="margin-bottom:6px;">Cuéntanos quién eres</h2>
              <p class="field-hint" style="margin-bottom:22px;">Estos datos solo se usan para personalizar tu informe de resultados.</p>
              <form id="intakeForm" novalidate>
                <div class="field">
                  <label for="f-nombre">Nombre completo</label>
                  <input type="text" id="f-nombre" name="nombre" value="${escapeHTML(u.nombre)}" autocomplete="name" required>
                </div>
                <div class="field">
                  <label for="f-correo">Correo electrónico</label>
                  <input type="email" id="f-correo" name="correo" value="${escapeHTML(u.correo)}" autocomplete="email" required>
                </div>
                <div class="field-row">
                  <div class="field">
                    <label for="f-profesion">Profesión</label>
                    <input type="text" id="f-profesion" name="profesion" value="${escapeHTML(u.profesion)}" placeholder="Ej: Psicóloga clínica" required>
                  </div>
                  <div class="field">
                    <label for="f-pais">País</label>
                    <input type="text" id="f-pais" name="pais" value="${escapeHTML(u.pais)}" autocomplete="country-name" required>
                  </div>
                </div>
                <div class="field">
                  <label for="f-experiencia">Años de experiencia clínica</label>
                  <input type="number" id="f-experiencia" name="experiencia" value="${escapeHTML(u.experiencia)}" min="0" step="0.5" required>
                </div>
                <div class="field-error" id="formError" role="alert"></div>
                <div class="nav-row">
                  <button type="button" class="btn btn-ghost" data-action="go-intro">← Atrás</button>
                  <button type="submit" class="btn btn-primary">Continuar</button>
                </div>
              </form>
            </div>`;
        }

        function screenInstructions(){
          return `
            <div class="wordmark">Alma y Mente</div>
            <div class="card">
              <span class="eyebrow">Antes de empezar el examen</span>
              <h2>Cómo responder</h2>
              <p>A continuación encontrarás situaciones clínicas inspiradas en casos frecuentes de ruptura, dependencia emocional, rumiación, apego ansioso, relaciones ambiguas y vínculos difíciles.</p>
              <div class="instructions-list">
                <p style="margin-bottom:.6em;"><strong>No hay respuestas correctas o incorrectas.</strong></p>
                <p style="margin-bottom:0;">Todas las opciones representan formas válidas de acompañar. Lo que buscamos identificar es cuál suele ser tu primer impulso como terapeuta.</p>
              </div>
              <p class="field-hint">Son 40 escenas breves. Puedes avanzar y retroceder, y tu progreso se guarda automáticamente en este dispositivo.</p>
              <div class="nav-row">
                <button class="btn btn-ghost" data-action="go-form">← Atrás</button>
                <button class="btn btn-primary" data-action="start-quiz">Comenzar examen</button>
              </div>
            </div>`;
        }

        function screenQuiz(){
          ensureOptionOrder();
          const idx = state.currentQuestion;
          const total = QUESTIONS.length;
          const q = QUESTIONS[idx];
          const displayOptions = getDisplayOptions(idx);
          const selected = state.answers[idx];
          const pct = (idx/total)*100;
          const isLast = idx === total-1;
          const isFirst = idx === 0;

          const optionsHTML = displayOptions.map(function(opt, i){
            const isSel = selected === opt.profile;
            return `
              <button type="button" class="option${isSel ? " selected" : ""}" data-action="select-option" data-profile="${opt.profile}" role="radio" aria-checked="${isSel}">
                <span class="option-dot" aria-hidden="true"></span>
                <span>${escapeHTML(opt.text)}</span>
              </button>`;
          }).join("");

          return `
            <div class="wordmark">Alma y Mente</div>
            <div class="card">
              <div class="trail-wrap" aria-hidden="false">
                <div class="trail-track">
                  <div class="trail-fill" style="width:${pct}%;"></div>
                  <div class="trail-marker" style="left:${pct}%;"></div>
                </div>
                <span class="trail-count">${idx+1} / ${total}</span>
              </div>
              <p class="sr-only" aria-live="polite">Pregunta ${idx+1} de ${total}</p>
              <p class="scene">${escapeHTML(q.scene)}</p>
              <div class="options" role="radiogroup" aria-label="Opciones de respuesta">${optionsHTML}</div>
              <div class="nav-row">
                <button class="btn btn-ghost" data-action="prev-question" ${isFirst ? "disabled" : ""}>← Anterior</button>
                <button class="btn btn-primary" data-action="next-question" ${!selected ? "disabled" : ""}>${isLast ? "Ver resultados" : "Siguiente →"}</button>
              </div>
            </div>`;
        }

        function profileLegendHTML(results){
          return `
            <div class="legend">
              ${PROFILE_ORDER.map(function(p){
                return `<span class="legend-item"><span class="legend-dot" style="background:${PROFILES[p].color};"></span>${PROFILES[p].label}: ${results.percentages[p]}%</span>`;
              }).join("")}
            </div>`;
        }

        function screenResults(){
          const r = calculateResults();
          const primary = PROFILES[r.primary];
          const secondary = PROFILES[r.secondary];
          const u = state.userInfo;

          let secondaryBlockHTML = "";
          if(r.isTie){
            secondaryBlockHTML = `
              <div class="tie-note">Tu estilo combina con fuerza estas dos experiencias terapéuticas: <strong>${PROFILES[r.sorted[0]].title}</strong> y <strong>${PROFILES[r.sorted[1]].title}</strong>.</div>`;
          } else {
            secondaryBlockHTML = `
              <div class="section-block">
                <h3>Tu perfil secundario</h3>
                <div class="secondary-card">
                  <strong style="font-family:'Fraunces',serif; font-size:1.05rem;">${secondary.title}</strong>
                  <p style="margin-top:8px; margin-bottom:0; font-size:.92rem;">${secondary.description}</p>
                </div>
              </div>`;
          }

          return `
            <div class="wordmark">Alma y Mente</div>
            <div class="card">
              <p class="field-hint center" style="margin-bottom:4px;">${escapeHTML(u.nombre)} · ${escapeHTML(u.fecha)}</p>
              <div class="profile-hero">
                <span class="profile-tag">Tu perfil principal</span>
                <h2 class="profile-title">${primary.title}</h2>
              </div>
              <p>${primary.description}</p>
              <p>${primary.fortaleza}</p>

              <div class="chart-wrap">
                <canvas id="barChart" role="img" aria-label="Gráfico de barras con el porcentaje de cada perfil terapéutico"></canvas>
                ${profileLegendHTML(r)}
              </div>

              ${secondaryBlockHTML}

              <div class="section-block">
                <h3>Tu siguiente nivel como terapeuta</h3>
                <p>${primary.siguienteNivel}</p>
              </div>

              <div class="section-block">
                <h3>Cómo probablemente te experimentan tus pacientes</h3>
                <p class="quote-block">"${primary.frase}"</p>
              </div>

              ${restartConfirmPending ? `
              <div class="confirm-block">
                <p>¿Seguro que quieres reiniciar? Se borrará tu progreso actual.</p>
                <div class="actions-row" style="margin-top:0;">
                  <button class="btn btn-danger" data-action="confirm-restart">Sí, borrar y reiniciar</button>
                  <button class="btn btn-ghost" data-action="cancel-restart">Cancelar</button>
                </div>
              </div>` : `
              <div class="actions-row">
                <button class="btn btn-gold" data-action="download-pdf">⬇️ Descargar resultado en PDF</button>
                <button class="btn btn-ghost" data-action="restart-quiz">Reiniciar examen</button>
              </div>
              <p class="status-note" id="pdfStatus"></p>`}
            </div>`;
        }

        /* ---------------------------------------------------------------
           7. GRÁFICO DE BARRAS (canvas, sin librerías)
           --------------------------------------------------------------- */
        function drawBarChart(){
          const canvas = document.getElementById("barChart");
          if(!canvas) return;
          const r = calculateResults();
          const dpr = window.devicePixelRatio || 1;
          const cssW = canvas.clientWidth || canvas.parentElement.clientWidth;
          const cssH = 240;
          canvas.width = cssW * dpr;
          canvas.height = cssH * dpr;
          canvas.style.height = cssH + "px";
          const ctx = canvas.getContext("2d");
          ctx.scale(dpr, dpr);
          ctx.clearRect(0,0,cssW,cssH);

          const n = PROFILE_ORDER.length;
          const padding = 14;
          const baseline = cssH - 36;
          const maxBarH = baseline - 26;
          const gap = 14;
          const barW = (cssW - padding*2 - gap*(n-1)) / n;

          PROFILE_ORDER.forEach(function(p, i){
            const val = r.percentages[p];
            const h = Math.max(4, (val/100) * maxBarH);
            const x = padding + i*(barW+gap);
            const y = baseline - h;

            // barra con esquinas redondeadas arriba
            const radius = Math.min(8, barW/2);
            ctx.fillStyle = PROFILES[p].color;
            ctx.beginPath();
            ctx.moveTo(x, baseline);
            ctx.lineTo(x, y+radius);
            ctx.arcTo(x, y, x+radius, y, radius);
            ctx.lineTo(x+barW-radius, y);
            ctx.arcTo(x+barW, y, x+barW, y+radius, radius);
            ctx.lineTo(x+barW, baseline);
            ctx.closePath();
            ctx.fill();

            // porcentaje encima de la barra
            ctx.fillStyle = "#34302A";
            ctx.font = "600 12px Inter, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(val + "%", x+barW/2, y-8);

            // etiqueta corta debajo
            ctx.fillStyle = "#73695C";
            ctx.font = "600 11px Inter, sans-serif";
            ctx.fillText(PROFILES[p].label, x+barW/2, baseline+18);
          });
        }

        let chartResizeHandler = null;
        function attachChartResize(){
          if(chartResizeHandler) window.removeEventListener("resize", chartResizeHandler);
          chartResizeHandler = function(){ if(state.step === "results") drawBarChart(); };
          window.addEventListener("resize", chartResizeHandler);
        }

        /* ---------------------------------------------------------------
           8. GENERACIÓN DE PDF (jsPDF, vía CDN)
           --------------------------------------------------------------- */
        function hexToRgb(hex){
          const clean = hex.replace("#","");
          const num = parseInt(clean, 16);
          return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
        }

        function generatePDF(){
          const statusEl = document.getElementById("pdfStatus");
          function setStatus(msg){ if(statusEl) statusEl.textContent = msg; }

          if(!window.jspdf || !window.jspdf.jsPDF){
            setStatus("No se pudo cargar el generador de PDF. Verifica tu conexión a internet e inténtalo de nuevo.");
            return;
          }
          try{
          setStatus("Generando PDF…");
          const { jsPDF } = window.jspdf;
          const doc = new jsPDF({ unit:"mm", format:"a4" });
          const marginX = 20, pageW = 210, maxW = pageW - marginX*2;
          let y = 24;

          function ensureSpace(needed){
            if(y + needed > 282){ doc.addPage(); y = 22; }
          }
          function addTitle(text, size){
            ensureSpace(size*0.6 + 6);
            doc.setFont("helvetica","bold"); doc.setFontSize(size);
            doc.setTextColor(52,48,42);
            doc.text(text, marginX, y);
            y += size*0.5 + 5;
          }
          function addParagraph(text, size){
            doc.setFont("helvetica","normal"); doc.setFontSize(size || 10.5);
            doc.setTextColor(70,64,56);
            const lines = doc.splitTextToSize(text, maxW);
            lines.forEach(function(line){
              ensureSpace(6);
              doc.text(line, marginX, y);
              y += 5.3;
            });
            y += 3;
          }
          function addSmall(text){
            doc.setFont("helvetica","italic"); doc.setFontSize(9.5);
            doc.setTextColor(115,105,92);
            ensureSpace(6);
            doc.text(text, marginX, y);
            y += 8;
          }

          const r = calculateResults();
          const primary = PROFILES[r.primary];
          const secondary = PROFILES[r.secondary];
          const u = state.userInfo;

          addTitle("Mapa del Estilo Terapéutico", 17);
          addTitle("Alma y Mente", 13);
          addSmall((u.nombre || "Participante") + "  ·  " + (u.fecha || todayFormatted()));

          ensureSpace(10);
          doc.setDrawColor(228,214,186);
          doc.line(marginX, y, pageW-marginX, y);
          y += 10;

          addTitle("Tu perfil principal", 13);
          addParagraph(primary.title, 12);
          addParagraph(primary.description);
          addParagraph(primary.fortaleza);

          // gráfico de barras dibujado directamente en el PDF
          ensureSpace(70);
          const chartY = y, chartH = 46, chartTop = chartY;
          const n = PROFILE_ORDER.length;
          const chartGap = 8;
          const chartBarW = (maxW - chartGap*(n-1)) / n;
          PROFILE_ORDER.forEach(function(p, i){
            const val = r.percentages[p];
            const h = Math.max(2, (val/100)*chartH);
            const x = marginX + i*(chartBarW+chartGap);
            const barY = chartTop + chartH - h;
            const rgb = hexToRgb(PROFILES[p].color);
            doc.setFillColor(rgb[0], rgb[1], rgb[2]);
            doc.rect(x, barY, chartBarW, h, "F");
            doc.setFont("helvetica","bold"); doc.setFontSize(9);
            doc.setTextColor(52,48,42);
            doc.text(val + "%", x + chartBarW/2, barY - 2, { align:"center" });
            doc.setFont("helvetica","normal"); doc.setFontSize(8);
            doc.setTextColor(90,84,76);
            doc.text(PROFILES[p].label, x + chartBarW/2, chartTop + chartH + 6, { align:"center" });
          });
          y = chartTop + chartH + 16;

          if(r.isTie){
            addParagraph("Tu estilo combina con fuerza estas dos experiencias terapéuticas: " + PROFILES[r.sorted[0]].title + " y " + PROFILES[r.sorted[1]].title + ".");
          } else {
            addTitle("Tu perfil secundario", 13);
            addParagraph(secondary.title, 12);
            addParagraph(secondary.description);
          }

          addTitle("Tu siguiente nivel como terapeuta", 13);
          addParagraph(primary.siguienteNivel);

          addTitle("Cómo probablemente te experimentan tus pacientes", 13);
          doc.setFont("helvetica","italic"); doc.setFontSize(11.5);
          doc.setTextColor(52,48,42);
          const quoteLines = doc.splitTextToSize('"' + primary.frase + '"', maxW);
          quoteLines.forEach(function(line){ ensureSpace(7); doc.text(line, marginX, y); y += 6.5; });

          const safeName = (u.nombre || "participante").toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g,"")
            .replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"") || "participante";
          doc.save("resultado-" + safeName + "-alma-y-mente.pdf");
          setStatus("PDF descargado correctamente.");
          }catch(err){
            setStatus("Ocurrió un problema al generar el PDF. Inténtalo de nuevo.");
          }
        }

        /* ---------------------------------------------------------------
           9. NAVEGACIÓN / ACCIONES
           --------------------------------------------------------------- */
        function goTo(step){ state.step = step; saveState(); render(); }

        function handleFormSubmit(e){
          e.preventDefault();
          const nombre = document.getElementById("f-nombre").value.trim();
          const correo = document.getElementById("f-correo").value.trim();
          const profesion = document.getElementById("f-profesion").value.trim();
          const pais = document.getElementById("f-pais").value.trim();
          const experiencia = document.getElementById("f-experiencia").value.trim();
          const errorEl = document.getElementById("formError");

          const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
          if(!nombre || !correo || !profesion || !pais || experiencia === ""){
            errorEl.textContent = "Por favor completa todos los campos.";
            return;
          }
          if(!emailOk){
            errorEl.textContent = "Ingresa un correo electrónico válido.";
            return;
          }
          state.userInfo = {
            nombre: nombre, correo: correo, profesion: profesion, pais: pais,
            experiencia: experiencia, fecha: todayFormatted()
          };
          saveState();
          goTo("instructions");
        }

        function selectOption(profile){
          state.answers[state.currentQuestion] = profile;
          saveState();
          render();
        }

        function nextQuestion(){
          if(state.answers[state.currentQuestion] === null) return; // no avanzar sin responder
          if(state.currentQuestion < QUESTIONS.length - 1){
            state.currentQuestion += 1;
            saveState();
            render();
          } else {
            goTo("results");
          }
        }

        function prevQuestion(){
          if(state.currentQuestion > 0){
            state.currentQuestion -= 1;
            saveState();
            render();
          }
        }

        function startQuiz(){
          if(!state.optionOrder){
            state.optionOrder = QUESTIONS.map(function(q){ return shuffledIndices(q.options.length); });
          }
          state.currentQuestion = 0;
          goTo("quiz");
        }

        app.addEventListener("click", function(e){
          const target = e.target.closest("[data-action]");
          if(!target) return;
          const action = target.getAttribute("data-action");
          if(action === "go-intro") goTo("intro");
          else if(action === "go-form") goTo("form");
          else if(action === "start-quiz") startQuiz();
          else if(action === "select-option") selectOption(target.getAttribute("data-profile"));
          else if(action === "next-question") nextQuestion();
          else if(action === "prev-question") prevQuestion();
          else if(action === "download-pdf") generatePDF();
          else if(action === "restart-quiz"){ restartConfirmPending = true; render(); }
          else if(action === "confirm-restart"){ restartConfirmPending = false; resetState(); }
          else if(action === "cancel-restart"){ restartConfirmPending = false; render(); }
        });

        app.addEventListener("submit", function(e){
          if(e.target && e.target.id === "intakeForm") handleFormSubmit(e);
        });

        /* ---------------------------------------------------------------
           10. CICLO DE VIDA POST-RENDER
           --------------------------------------------------------------- */
        function afterRender(){
          if(state.step === "form"){
            const first = document.getElementById("f-nombre");
            if(first) first.focus();
          }
          if(state.step === "results"){
            drawBarChart();
            attachChartResize();
          }
        }

        /* ---------------------------------------------------------------
           11. INICIO
           --------------------------------------------------------------- */
        render();

      })();
