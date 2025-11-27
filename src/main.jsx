import { render } from 'preact'
import "./app.css"
import "./sass/styles.sass";
import * as bootstrap from "bootstrap";
// window.bootstrap = bootstrap
import { App } from './app.jsx'


render(<App />, document.getElementById('app'))
