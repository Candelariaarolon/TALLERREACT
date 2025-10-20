import { useState } from 'react'
import { Box, Typography, Button, Avatar, Paper } from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import styles from '../Curriculum/Curriculum.module.css'

function SobreMi() {
  const [verMas, setVerMas] = useState(false)

  return (
    <Box className={styles.curriculum}> 
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        p: 3,
        gap: 4,
        maxWidth: 800,
        mt: 1,
      
        mx: 'auto',
      }}
    >
      {/* Círculo con foto */}
      <Avatar
        alt="Candelaria Rolón"
        src="/foto.jpg"
        sx={{ width: 200, height: 200 }}
      />

      {/* Contenedor tipo tarjeta */}
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3, flex: 1 }}>
        <Typography variant="h4" gutterBottom>
          Sobre mí
        </Typography>

        <Typography variant="body1" paragraph>
          Soy desarrolladora de software apasionada por la tecnología y la innovación. Me encanta
          aprender nuevas herramientas y enfrentar desafíos.
        </Typography>

        {verMas && (
          <Typography variant="body2" paragraph>
            Además, disfruto trabajar en equipo y participar en proyectos donde pueda combinar la
            creatividad con la lógica. Siempre busco crecer profesionalmente y aportar valor a cada
            desarrollo.
          </Typography>
        )}

        <Button
          variant="contained"
          color="primary"
          onClick={() => setVerMas(!verMas)}
          startIcon={<EmailIcon />}
        >
          {verMas ? 'Ver menos' : 'Ver más'}
        </Button>
      </Paper>
    </Box>
  </Box>
  )
}

export default SobreMi
