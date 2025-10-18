import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
    return(
        <div>
            <h2>Custom App</h2>
        </div>
    )
}

/* const reactElement ={
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click me to visit google'
} */

const anotherUser = ''

const reactElement = React.createElement(
    'a',
    {
        href: 'https://google.com',
        target: '_blank'
    },
    'click to visit to google',
     anotherUser
)

const anotherElement =(
    <a href='https://google.com' target='_blank'>Vist google</a>

)
createRoot(document.getElementById('root')).render(
   <App />

)
