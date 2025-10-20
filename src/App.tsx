import './App.css'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import PublicRoute from './components/Layout/PublicRoute'
import PrivateRoute from './components/Layout/PrivateRoute'

import Hero from './components/Hero/Hero'
import Login from './components/Login/Login'
import Habilidades from './components/Habilidades/Habilidades'
import SobreMi from './components/SobreMi/SobreMi'
import Curriculum from './components/Curriculum/Curriculum'

import UseEffectBasics from './components/UseEffectBasics/UseEffectBasics'
import UseStateExample from './components/useStateExample/useStateExample'
import InputExample from './components/UserCard/InputExample'
import OutputExample from './components/TitleButtonContainer/OutputExampleContainer'
import HttpExample from './components/UserDisplay/HttpExample'
import NoteList from './components/NoteList/NoteList'
import FormExample from './components/Forms/forms-example'
import MaterialExample from './components/MaterialExample/material-example'
import HelloWorld from './components/HelloWorld'

function App() {
  return (
    <Routes>
      {/* 👇 Landing pública SIN layout */}
      <Route path="/" element={<Hero />} />
      <Route path="/login" element={<Login />} />
      {/* 👇 Rutas públicas CON layout (navbar visible) */}
      <Route element={<PublicRoute />}>
        <Route element={<Layout />}>
          
          <Route path="/habilidades" element={<Habilidades />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
        </Route>
      </Route>

      {/* 👇 Rutas privadas CON layout (después del login) */}
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/input-example" element={<InputExample />} />
          <Route path="/use-state" element={<UseStateExample />} />
          <Route path="/output-example" element={<OutputExample />} />
          <Route path="/notes" element={<NoteList />} />
          <Route path="/use-effect" element={<UseEffectBasics />} />
          <Route path="/http-example" element={<HttpExample />} />
          <Route path="/user-display" element={<HelloWorld />} />
          <Route path="/form-example" element={<FormExample />} />
          <Route path="/material-example" element={<MaterialExample />} />
        </Route>
      </Route>

      {/* 👇 Fallback */}
      <Route path="*" element={<div>404 - Página no encontrada</div>} />
    </Routes>
  )
}

export default App
