// 1. LÓGICA DE LA LÁMPARA (Al principio para que no falle)
const lampara = document.querySelector('#flashlightFront');

if (lampara) {
    // Le decimos al navegador que esta parte sí se puede clickear
    lampara.style.pointerEvents = "all";
    lampara.style.cursor = "pointer";

    // Encender al pasar el ratón
    lampara.addEventListener('mouseenter', () => {
        goLight();
        gsap.to(['#eyeL', '#eyeR'], { duration: 0.2, scale: 1.3, transformOrigin: "center center" });
    });

    // Apagar al quitar el ratón
    lampara.addEventListener('mouseleave', () => {
        goDark();
        gsap.to(['#eyeL', '#eyeR'], { duration: 0.2, scale: 1, transformOrigin: "center center" });
    });
}

// Funciones de luces y colores
function goDark() {
    gsap.set('#light', { visibility: "hidden" });
    gsap.set('.lettersSide', { fill: "#051d2c", stroke: "#031219" });
    gsap.set('.lettersFront', { fill: "#051d2c", stroke: "#031219" });
    gsap.set('#lettersShadow', { opacity: 0.05 });
    gsap.set('.hlFur', { fill: "#67b1e0" });
    gsap.set('.hlSkin', { fill: "#88c9f2" });
}

function goLight() {
    gsap.set('#light', { visibility: "visible" });
    gsap.set('.lettersSide', { fill: "#3A7199", stroke: "#265D85" });
    gsap.set('.lettersFront', { fill: "#67B1E0", stroke: "#265D85" });
    gsap.set('#lettersShadow', { opacity: 0.2 });
    gsap.set('.hlFur', { fill: "#FFF" });
    gsap.set('.hlSkin', { fill: "#ddf1fa" });
}

// Empezar con la luz apagada por defecto
goDark();

// 2. LÓGICA DEL YETI (Aislada para evitar errores en consola)
try {
    gsap.registerPlugin(MorphSVGPlugin);
    
    let chatterTL = gsap.timeline({ repeat: -1, yoyo: true });
    let mouthShape4 = "M149.2 116.7c-4.6 3.7-6.7 8.8-5.2 14.6.1.3.1.5.2.8.6 1.5 2.4 2.3 3.9 1.7l11.2-4.4 11.2-4.4c1.5-.6 2.3-2.4 1.7-3.9-.1-.3-.2-.5-.4-.7-2.8-5.2-8.2-7.2-14-6.9-3.6.2-5.9 1.1-8.6 3.2z";
    
    chatterTL
        .to(['#mouthBG', '#mouthPath', '#mouthOutline'], { duration: 0.1, morphSVG: mouthShape4 }, 0)
        .to('#chin', { duration: 0.1, y: 1.5 }, 0);
        
} catch (error) {
    console.warn("El plugin MorphSVG no está disponible, pero la lámpara seguirá funcionando.");
}