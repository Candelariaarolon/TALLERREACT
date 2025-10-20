// src/components/Curriculum.tsx

import SobreMi from '../SobreMi/SobreMi'
import Habilidades from '../Habilidades/Habilidades'
import { Box } from '@mui/material'


function Curriculum() {
  return (
<Box sx={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
  <SobreMi />
  <Habilidades />
</Box>

  )
}

export default Curriculum
