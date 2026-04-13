  import React, { useState } from 'react';
  import { Typography, Button, TextField, Box, List, ListItem, ListItemText, Divider, IconButton, Paper} from '@mui/material';
  import { experimentalStyled as styled } from '@mui/material/styles';
  import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
  import EditRoundedIcon from '@mui/icons-material/EditRounded';
  import Grid from '@mui/material/Grid2';
  import { createTheme, ThemeProvider } from '@mui/material/styles';

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(2),
    textAlign: 'center',
    color: theme.palette.text.secondary,
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
    }),
  }));

  const theme = createTheme();

  theme.typography.h3 = {
    fontSize: '1.2rem',
    '@media (min-width:600px)': {
      fontSize: '1.5rem',
    },
    [theme.breakpoints.up('md')]: {
      fontSize: '2rem',
    },
  };

  interface Task {
    id: number;
    content: string;
  }

  interface UpdateTaskProps {
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  }

  const UpdateTasks: React.FC<UpdateTaskProps> = ({ tasks, setTasks }) => {
    const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
    const [editingTaskContent, setEditingTaskContent] = useState<string>('');

    const handleDeleteTask = (taskId: number) => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    };

    const handleEditTask = (taskId: number, currentContent: string) => {
      setEditingTaskId(taskId);
      setEditingTaskContent(currentContent);
    };

    const saveEditedTask = () => {
      if (editingTaskContent.trim()) {
        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task.id === editingTaskId ? { ...task, content: editingTaskContent } : task
          )
        );
        setEditingTaskId(null);
        setEditingTaskContent('');
      }
    };

    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 6, 
          padding: 2,
          maxWidth: 800, 
          mx: 'auto', 
        }}
      >
        <Grid container spacing={{ xs: 1, md: 2 }} columns={{ xs: 4, sm: 8, md: 12 }} sx={{display:'flex', flexDirection:'column'}}>
          <Grid sx={{xs:12}}>
          <ThemeProvider theme={theme}>
          <Typography
          variant="h3"
          component="h2"
          align="center"
          sx={{ color: 'secondary.main', mb: 2}}
        >
          <b>Update Tasks</b>
        </Typography>
        </ThemeProvider>
          </Grid>

          {editingTaskId !== null && (
            <Grid sx={{xs:12, sm:8, md:6 }}>
              <Item>
                <Grid container spacing={2} sx={{display:'flex', flexDirection:'column'}}>
                  <Grid sx={{xs:12}}>
                    <TextField
                      label="Edit Task"
                      variant="outlined"
                      value={editingTaskContent}
                      onChange={(e) => setEditingTaskContent(e.target.value)}
                      fullWidth
                    />
                  </Grid>
                  <Grid  sx={{xs:12}}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={saveEditedTask}
                      fullWidth
                      sx={{ textTransform: 'none', fontWeight: 'bold', py: 1.2 }}
                    >
                      Save Changes
                    </Button>
                  </Grid>
                </Grid>
              </Item>
            </Grid>
          )}

          <Grid sx={{xs:12}} >
            <Item>
              <List sx={{ bgcolor: 'background.default', borderRadius: 1 }}>
                {tasks.map((task) => (
                  <React.Fragment key={task.id}>
                    <ListItem
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: 2,
                        py: 1.5,
                        borderRadius: 1,
                        transition: 'background-color 0.3s',
                        '&:hover': {
                          backgroundColor: 'rgba(0, 0, 0, 0.04)',
                        },
                      }}
                    >
                      <ListItemText
                        primary={task.content}
                        sx={{
                          color: 'text.primary',
                          wordBreak: 'break-word',
                        }}
                      />
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton
                          color="success"
                          onClick={() => handleEditTask(task.id, task.content)}
                          aria-label="Edit Task"
                        >
                          <EditRoundedIcon />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleDeleteTask(task.id)}
                          aria-label="Delete Task"
                        >
                          <DeleteRoundedIcon />
                        </IconButton>
                      </Box>
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                ))}
              </List>
            </Item>
          </Grid>
        </Grid>
      </Box>
    );
  };

  export default UpdateTasks;




