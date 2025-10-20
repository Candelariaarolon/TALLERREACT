import { Box, Typography, Paper, Grid, Avatar, Chip } from '@mui/material'
import CodeIcon from '@mui/icons-material/Code'
import StorageIcon from '@mui/icons-material/Storage'
import LanguageIcon from '@mui/icons-material/Language'
import GroupIcon from '@mui/icons-material/Group'
import BuildIcon from '@mui/icons-material/Build'
import BoltIcon from '@mui/icons-material/Bolt'
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects'
import styles from '../Curriculum/Curriculum.module.css'

const skills = [
  { name: 'Frontend (HTML, CSS, JS)', icon: <CodeIcon /> },
  { name: 'Backend (Golang, Python, C++)', icon: <BuildIcon /> },
  { name: 'Bases de Datos (SQL, NoSQL)', icon: <StorageIcon /> },
  { name: 'Flexibilidad de Lenguajes', icon: <LanguageIcon /> },
  { name: 'Trabajo en Equipo', icon: <GroupIcon /> },
  { name: 'Resolución de Problemas', icon: <BoltIcon /> },
  { name: 'Comunicación Efectiva', icon: <EmojiObjectsIcon /> },
  { name: 'Adaptabilidad', icon: <EmojiObjectsIcon /> },
]

function Habilidades() {
  return (
    <Box className={styles.curriculum} id="habilidades">

      <Typography variant="h3" align="center" gutterBottom>
        Habilidades
      </Typography>
      <Typography variant="body1" align="center" paragraph sx={{ mb: 4 }}>
        Me desempeño en diversas áreas de la programación y el desarrollo de software:
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {skills.map((skill, index) => (
          <Grid item key={index} xs={12} sm={6} md={3}>
            <Paper
              elevation={6}
              sx={{
                p: 3,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
                borderRadius: 4,
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
                },
              }}
            >
              <Avatar sx={{ bgcolor: '#6f6f86', mb: 1 }}>{skill.icon}</Avatar>
              <Typography variant="h6" align="center">
                {skill.name}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  
  )
}

export default Habilidades
