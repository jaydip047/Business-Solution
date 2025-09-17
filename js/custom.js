// Mobile - Menu ----------
document.addEventListener(
    "DOMContentLoaded", () => {
        new Mmenu("#menu", {
            "offCanvas": {
                "position": "right-front"
            },
            "theme": "light",
            "iconbar": {
                "use": true,
                "top": [
                    "<a href='#/'><i class='fa-brands fa-facebook-f'></i></a>",
                    "<a href='#/'><i class='fa-brands fa-instagram'></i></a>",
                    "<a href='#/'><i class='fa-brands fa-linkedin-in'></i></a>",
                    "<a href='#/'><i class='fa-brands fa-twitter'></i></a>"
                ]
            }
        });
    }
);


