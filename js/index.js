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

if (WELCOME_SCREEN) {
    /* 
        sessionStorage es una libreta que viene con el navegador y sirve para recordar cosas que has visto apuntandolas. Con getItem cogemos lo que hay apuntado en la libreta 
        por ejemplo, welcomeseen. Una vez lo coja de la libreta y lo quita.
        Apuntar (setItem): cuando haces clic en la bienvenida, la web apunta "este usuario ya la ha visto".
        Mirar (getItem): cada vez que cargas Inicio, la web mira la libreta. Si pone "ya la ha visto", no te la enseña.
    */
    if (sessionStorage.getItem('welcomeSeen')) {
        WELCOME_SCREEN.remove()
    /*
        Mira en la libreta si está apuntado "ya ha visto la bienvenida".
        Si lo está, quita la pantalla de bienvenida para que no salga.
    */
    }

    WELCOME_SCREEN.addEventListener('click', () => {
        WELCOME_SCREEN.classList.add('hide')
        sessionStorage.setItem('welcomeSeen', 'true')
    })
    /* 
        Cuando el usuario haga clic en la pantalla de bienvenida:
        ocúltala con la animación,
        y apunta en la libreta: "ya ha visto la bienvenida = sí".
    */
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
