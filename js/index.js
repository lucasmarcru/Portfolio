// POPUP

const TRIGGER_MENU = document.getElementById('trigger-menu')
const POPUP_MENU = document.getElementById('popup-menu')
const CLOSE_MENU = document.getElementById('close-menu')

if (TRIGGER_MENU && POPUP_MENU && CLOSE_MENU) /* Traemelos */ {

    TRIGGER_MENU.addEventListener('click', () => {
        POPUP_MENU.classList.add('active')
    })

    CLOSE_MENU.addEventListener('click', () => {
        POPUP_MENU.classList.remove('active')
    })
}

// Welcome screen

const WELCOME_SCREEN = document.getElementById('welcome-screen')
const WELCOME_ENTER = document.getElementById('welcome-enter')

if (WELCOME_SCREEN && WELCOME_ENTER) {
    /*
        sessionStorage es una libreta que viene con el navegador y sirve para recordar cosas.
        Mirar (getItem): cada vez que cargas Inicio, la web mira la libreta. Si pone "ya la ha visto", quita la bienvenida.
        Apuntar (setItem): cuando haces clic en el botón, la web apunta "este usuario ya la ha visto".
    */
    if (sessionStorage.getItem('welcomeSeen')) {
        WELCOME_SCREEN.remove()
    }

    /* Handler: lo que pasa cuando el usuario hace clic en el botón. Oculta la bienvenida con la animación y lo apunta en la libreta. */
    const handleWelcomeClick = () => {
        WELCOME_SCREEN.classList.add('hide')
        sessionStorage.setItem('welcomeSeen', 'true')
    }

    WELCOME_ENTER.addEventListener('click', handleWelcomeClick)
}



// CTA: círculo que sigue al cursor

const CTA = document.querySelector('.cta__block')
const GLOW = document.querySelector('.cta__glow')

if (CTA && GLOW) {
    CTA.addEventListener/* Estate atento a cuando el ratón se mueva por encima del CTA */('mousemove', (event) => {

        /*
            El ratón te dice dónde está midiendo desde la esquina de la pantalla.
            El círculo se coloca midiendo desde la esquina del CTA. 
        */

        const rect = CTA.getBoundingClientRect() // getBoundingClientRect para preguntar donde esta el CTA ahora mismo. rect es la caja donde guardamos la respuesta para poder usarla en las líneas siguientes.
        const x = event.clientX - rect.left
        const y = event.clientY - rect.top

        /*
            Const x = ...Creamos una caja llamada X y guarda dentro el resultado de lo que hay a la derecha. Con esta variable guardamos el resultado de la resta para utilizarlo mas abajo.
            event.clientX es dónde está el ratón en horizontal, contando desde el borde izquierdo de la pantalla. 
            rect.left dónde empieza el CTA por la izquierda. Se mide todo normalmente desde la izquierda.
            RESTAMOS EVENT.CLIENTX (Donde esta el raton en la pantalla) MENOS RECTLEFT (Donde esta el CTA) Y LO MISMO CON EL TOP.
        */

        GLOW.style.left = x + 'px'
        GLOW.style.top = y + 'px'
        /*
            a "x" e "y" le decimos que el resultado lo ponga en px para que lo entienda el CSS. 
        */
    })
}
