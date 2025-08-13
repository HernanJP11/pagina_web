/** @jsxImportSource @emotion/react */


import { Fragment } from "react"
import { Box as RadixThemesBox, Button as RadixThemesButton, Flex as RadixThemesFlex, Link as RadixThemesLink, Text as RadixThemesText } from "@radix-ui/themes"
import NextLink from "next/link"
import { Facebook as LucideFacebook, Instagram as LucideInstagram } from "lucide-react"
import NextHead from "next/head"
import { jsx } from "@emotion/react"



export default function Component() {
    




  return (
    jsx(
Fragment,
{},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["padding"] : "0.8em", ["background"] : "linear-gradient(to right,#ffc1c1,#fff3b0, #b0d0ff ,#e0b0ff)" }),direction:"column",gap:"4"},
jsx("img",{css:({ ["width"] : "300px" }),src:"/LOGO.png"},)
,jsx(
RadixThemesFlex,
{align:"start",className:"rx-Stack",direction:"row",gap:"6",wrap:"wrap"},
jsx(
RadixThemesBox,
{css:({ ["background"] : "#f3f1f1", ["padding"] : "1.5em", ["borderRadius"] : "16px", ["border"] : "1px solid #ddd", ["boxShadow"] : "0 0 8px red", ["width"] : "200px", ["transition"] : "all 0.3s ease-in-out", ["&:hover"] : ({ ["transform"] : "scale(1.25)", ["boxShadow"] : "0 0 15px rgba(0, 123, 255, 0.6)" }) })},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["textAlign"] : "center" }),direction:"column",gap:"4"},
jsx("img",{alt:"Icono del juego",css:({ ["width"] : "80px", ["height"] : "80px", ["borderRadius"] : "20px", ["objectFit"] : "cover" }),src:"/meteorito.png"},)
,jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "black", ["fontSize"] : "18px" })},
"Evita los meteoritos"
,),jsx(
RadixThemesText,
{as:"p",css:({ ["fontSize"] : "14px", ["color"] : "gray" })},
"Increibles Niveles, completa y diviertete"
,),jsx(
RadixThemesLink,
{asChild:true,css:({ ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) }),target:(true ? "_blank" : "")},
jsx(
NextLink,
{href:"/meteorito/index.html",passHref:true},
jsx(
RadixThemesButton,
{css:({ ["cursor"] : "pointer", ["background"] : "red", ["color"] : "white", ["&:hover"] : ({ ["background"] : "darkblue" }), ["borderRadius"] : "md" })},
"Jugar"
,),),),),),jsx(
RadixThemesBox,
{css:({ ["background"] : "#f3f1f1", ["padding"] : "1.5em", ["borderRadius"] : "16px", ["border"] : "1px solid #ddd", ["boxShadow"] : "0 0 8px orange", ["width"] : "200px", ["transition"] : "all 0.3s ease-in-out", ["&:hover"] : ({ ["transform"] : "scale(1.25)", ["boxShadow"] : "0 0 15px rgba(0, 123, 255, 0.6)" }) })},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["textAlign"] : "center" }),direction:"column",gap:"4"},
jsx("img",{alt:"Icono del juego",css:({ ["width"] : "80px", ["height"] : "80px", ["borderRadius"] : "20px", ["objectFit"] : "cover" }),src:"/culebrita.jpg"},)
,jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "black", ["fontSize"] : "18px" })},
"Culebrita"
,),jsx(
RadixThemesText,
{as:"p",css:({ ["fontSize"] : "14px", ["color"] : "gray" })},
"Prueba tu suerte en juegos cl\u00e1sicos"
,),jsx(
RadixThemesLink,
{asChild:true,css:({ ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) }),target:(true ? "_blank" : "")},
jsx(
NextLink,
{href:"/culebrita/index.html",passHref:true},
jsx(
RadixThemesButton,
{css:({ ["cursor"] : "pointer", ["background"] : "orange", ["color"] : "white", ["&:hover"] : ({ ["background"] : "darkblue" }), ["borderRadius"] : "md" })},
"Jugar"
,),),),),),jsx(
RadixThemesBox,
{css:({ ["background"] : "#f3f1f1", ["padding"] : "1.5em", ["borderRadius"] : "16px", ["border"] : "1px solid #ddd", ["boxShadow"] : "0 0 8px purple", ["width"] : "200px", ["transition"] : "all 0.3s ease-in-out", ["&:hover"] : ({ ["transform"] : "scale(1.25)", ["boxShadow"] : "0 0 15px rgba(0, 123, 255, 0.6)" }) })},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["textAlign"] : "center" }),direction:"column",gap:"4"},
jsx("img",{alt:"Icono del juego",css:({ ["width"] : "80px", ["height"] : "80px", ["borderRadius"] : "20px", ["objectFit"] : "cover" }),src:"/flappy.jpg"},)
,jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "black", ["fontSize"] : "18px" })},
"Flappy"
,),jsx(
RadixThemesText,
{as:"p",css:({ ["fontSize"] : "14px", ["color"] : "gray" })},
"Compite en tus deportes favoritos"
,),jsx(
RadixThemesLink,
{asChild:true,css:({ ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) }),target:(true ? "_blank" : "")},
jsx(
NextLink,
{href:"/flappy/index.html",passHref:true},
jsx(
RadixThemesButton,
{css:({ ["cursor"] : "pointer", ["background"] : "purple", ["color"] : "white", ["&:hover"] : ({ ["background"] : "darkblue" }), ["borderRadius"] : "md" })},
"Jugar"
,),),),),),),jsx(
RadixThemesFlex,
{align:"start",className:"rx-Stack",direction:"row",gap:"5",wrap:"wrap"},
jsx(
RadixThemesBox,
{css:({ ["background"] : "#f3f1f1", ["padding"] : "1.5em", ["borderRadius"] : "16px", ["border"] : "1px solid #ddd", ["boxShadow"] : "0 0 8px red", ["width"] : "200px", ["transition"] : "all 0.3s ease-in-out", ["&:hover"] : ({ ["transform"] : "scale(1.25)", ["boxShadow"] : "0 0 15px rgba(0, 123, 255, 0.6)" }) })},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["textAlign"] : "center" }),direction:"column",gap:"4"},
jsx("img",{alt:"Icono del juego",css:({ ["width"] : "80px", ["height"] : "80px", ["borderRadius"] : "20px", ["objectFit"] : "cover" }),src:"/mini-estrellas.jpg"},)
,jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "black", ["fontSize"] : "18px" })},
"Star Pop"
,),jsx(
RadixThemesText,
{as:"p",css:({ ["fontSize"] : "14px", ["color"] : "gray" })},
"Explora mundos y supera desaf\u00edos"
,),jsx(
RadixThemesLink,
{asChild:true,css:({ ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) }),target:(true ? "_blank" : "")},
jsx(
NextLink,
{href:"/star_pop/index.html",passHref:true},
jsx(
RadixThemesButton,
{css:({ ["cursor"] : "pointer", ["background"] : "red", ["color"] : "white", ["&:hover"] : ({ ["background"] : "darkblue" }), ["borderRadius"] : "md" })},
"Jugar"
,),),),),),jsx(
RadixThemesBox,
{css:({ ["background"] : "#f3f1f1", ["padding"] : "1.5em", ["borderRadius"] : "16px", ["border"] : "1px solid #ddd", ["boxShadow"] : "0 0 8px orange", ["width"] : "200px", ["transition"] : "all 0.3s ease-in-out", ["&:hover"] : ({ ["transform"] : "scale(1.25)", ["boxShadow"] : "0 0 15px rgba(0, 123, 255, 0.6)" }) })},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["textAlign"] : "center" }),direction:"column",gap:"4"},
jsx("img",{alt:"Icono del juego",css:({ ["width"] : "80px", ["height"] : "80px", ["borderRadius"] : "20px", ["objectFit"] : "cover" }),src:"/tetris.jpg"},)
,jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "black", ["fontSize"] : "18px" })},
"Tetris"
,),jsx(
RadixThemesText,
{as:"p",css:({ ["fontSize"] : "14px", ["color"] : "gray" })},
"Prueba tu suerte en juegos cl\u00e1sicos"
,),jsx(
RadixThemesLink,
{asChild:true,css:({ ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) }),target:(true ? "_blank" : "")},
jsx(
NextLink,
{href:"/tetris/index.html",passHref:true},
jsx(
RadixThemesButton,
{css:({ ["cursor"] : "pointer", ["background"] : "orange", ["color"] : "white", ["&:hover"] : ({ ["background"] : "darkblue" }), ["borderRadius"] : "md" })},
"Jugar"
,),),),),),jsx(
RadixThemesBox,
{css:({ ["background"] : "#f3f1f1", ["padding"] : "1.5em", ["borderRadius"] : "16px", ["border"] : "1px solid #ddd", ["boxShadow"] : "0 0 8px blue", ["width"] : "200px", ["transition"] : "all 0.3s ease-in-out", ["&:hover"] : ({ ["transform"] : "scale(1.25)", ["boxShadow"] : "0 0 15px rgba(0, 123, 255, 0.6)" }) })},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["textAlign"] : "center" }),direction:"column",gap:"4"},
jsx("img",{alt:"Icono del juego",css:({ ["width"] : "80px", ["height"] : "80px", ["borderRadius"] : "20px", ["objectFit"] : "cover" }),src:"/verdad-o-reto.webp"},)
,jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "black", ["fontSize"] : "18px" })},
"Verda o Reto"
,),jsx(
RadixThemesText,
{as:"p",css:({ ["fontSize"] : "14px", ["color"] : "gray" })},
"Pon a prueba tu mente con retos l\u00f3gicos"
,),jsx(
RadixThemesLink,
{asChild:true,css:({ ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) }),target:(true ? "_blank" : "")},
jsx(
NextLink,
{href:"/verdad_o_reto/index.html",passHref:true},
jsx(
RadixThemesButton,
{css:({ ["cursor"] : "pointer", ["background"] : "blue", ["color"] : "white", ["&:hover"] : ({ ["background"] : "darkblue" }), ["borderRadius"] : "md" })},
"Jugar"
,),),),),),jsx(
RadixThemesBox,
{css:({ ["background"] : "#f3f1f1", ["padding"] : "1.5em", ["borderRadius"] : "16px", ["border"] : "1px solid #ddd", ["boxShadow"] : "0 0 8px purple", ["width"] : "200px", ["transition"] : "all 0.3s ease-in-out", ["&:hover"] : ({ ["transform"] : "scale(1.25)", ["boxShadow"] : "0 0 15px rgba(0, 123, 255, 0.6)" }) })},
jsx(
RadixThemesFlex,
{align:"center",className:"rx-Stack",css:({ ["textAlign"] : "center" }),direction:"column",gap:"4"},
jsx("img",{alt:"Icono del juego",css:({ ["width"] : "80px", ["height"] : "80px", ["borderRadius"] : "20px", ["objectFit"] : "cover" }),src:"/traqui-traqui-x4.jpg"},)
,jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold", ["color"] : "black", ["fontSize"] : "18px" })},
"Triqui Traqui x4"
,),jsx(
RadixThemesText,
{as:"p",css:({ ["fontSize"] : "14px", ["color"] : "gray" })},
"Explora mundos y supera desaf\u00edos"
,),jsx(
RadixThemesLink,
{asChild:true,css:({ ["&:hover"] : ({ ["color"] : "var(--accent-8)" }) }),target:(true ? "_blank" : "")},
jsx(
NextLink,
{href:"/triki_traki_x4/index.html",passHref:true},
jsx(
RadixThemesButton,
{css:({ ["cursor"] : "pointer", ["background"] : "purple", ["color"] : "white", ["&:hover"] : ({ ["background"] : "darkblue" }), ["borderRadius"] : "md" })},
"Jugar"
,),),),),),),jsx(
RadixThemesFlex,
{align:"start",className:"rx-Stack",css:({ ["padding"] : "1em", ["borderTop"] : "1px solid #ccc", ["fontSize"] : "14px", ["color"] : "black" }),direction:"row",gap:"3"},
jsx(
RadixThemesText,
{as:"p",css:({ ["fontWeight"] : "bold" })},
"\u00a9 2025 POWERFUL PLAYER IEMPB"
,),jsx(RadixThemesFlex,{css:({ ["flex"] : 1, ["justifySelf"] : "stretch", ["alignSelf"] : "stretch" })},)
,jsx(LucideInstagram,{css:({ ["color"] : "black" })},)
,jsx(LucideFacebook,{css:({ ["color"] : "black" })},)
,),),jsx(
NextHead,
{},
jsx(
"title",
{},
"Powerful Player"
,),jsx("meta",{content:"favicon.ico",property:"og:image"},)
,),)
  )
}
