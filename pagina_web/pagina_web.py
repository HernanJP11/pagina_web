import reflex as rx
from rxconfig import config

ROJO = 'red'
NARANJA = 'orange'
AZUL = 'blue'
MORADO = 'purple'

# boton o carta de descripcion para cada juego
def game_card(ruta_imagen, color, title, description, link="#", color_sombra='blue'):
    return rx.box(
        rx.vstack(
            rx.image(
                src=ruta_imagen,
                width="80px",
                height="80px",
                border_radius="20px",
                object_fit="cover",
                alt="Icono del juego",
            ),
            rx.text(title, font_weight="bold",color='black', font_size="18px"),
            rx.text(description, font_size="14px", color="gray"),
            rx.link(
                rx.button(
                    "Jugar",
                    cursor="pointer",
                    bg=color,
                    color="white",
                    _hover={"bg": "darkblue"},
                    border_radius="md",
                ),
                href=link,
                is_external=True,
            ),
            text_align="center",
            align="center",
            spacing="4"
        ),
        bg="#f3f1f1",
        padding="1.5em",
        border_radius="16px",
        border="1px solid #ddd",
        box_shadow=f"0 0 8px {color_sombra}",  # sombra de color 
        width="200px",
        transition="all 0.3s ease-in-out",
        _hover={
            "transform": "scale(1.25)",
            "box_shadow": "0 0 15px rgba(0, 123, 255, 0.6)", 
        },
    )





def separador():
    return rx.box(
    height="1px",
    bg="gray",
    width="100%"
    )

#pie de pagina
def footer():
    return rx.hstack(
    rx.text("© 2025 POWERFUL PLAYER IEMPB",font_weight='bold'),
    rx.spacer(),
    rx.icon("instagram",color='black'),
    rx.icon("facebook",color='black'),
    padding="1em",
    border_top="1px solid #ccc",
    font_size="14px",
    color="black"
)
    
    
    
    
# pagina principal    
def index():
    return rx.vstack(
        rx.image(src='/LOGO.png', width='300px'),  
        rx.hstack(
            game_card('/meteorito.png', ROJO, 'Evita los meteoritos', 'Increibles Niveles, completa y diviertete', '/meteorito/index.html', ROJO),
            game_card("/culebrita.jpg", NARANJA, 'Culebrita', "Prueba tu suerte en juegos clásicos", "/culebrita/index.html", NARANJA),
            game_card("/flappy.jpg", MORADO, 'Flappy', "Compite en tus deportes favoritos", "/flappy/index.html", MORADO),
            spacing="6",
            wrap="wrap",
        ),
        
        
        # bloque de juegos 2
        rx.hstack(
            game_card("/mini-estrellas.jpg", ROJO, "Star Pop", "Explora mundos y supera desafíos", "/star_pop/index.html", ROJO),
            game_card("/tetris.jpg", NARANJA, "Tetris", "Prueba tu suerte en juegos clásicos", "/tetris/index.html", NARANJA),
            game_card("/verdad-o-reto.webp", AZUL, "Verda o Reto", "Pon a prueba tu mente con retos lógicos", "/verdad_o_reto/index.html", AZUL),
            game_card("/traqui-traqui-x4.jpg", MORADO, "Triqui Traqui x4", "Explora mundos y supera desafíos", "/triki_traki_x4/index.html", MORADO),
            spacing="5",
            wrap="wrap"
        ),
        
        footer(),
        padding="0.8em",
        align='center',
        bg="linear-gradient(to right,#ffc1c1,#fff3b0, #b0d0ff ,#e0b0ff)",
        spacing = '4'
    )
    


app = rx.App()
app.add_page(index,title='Powerful Player')
















