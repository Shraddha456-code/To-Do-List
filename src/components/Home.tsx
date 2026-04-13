import React, { useState, useEffect } from 'react';
import { Box, List, ListItem, ListItemText, Typography, Paper } from '@mui/material';

interface Task {
  id: number;
  content: string;
}

const getLocalTask = () => {
  const savedTasks = localStorage.getItem('tasks');
  return savedTasks ? JSON.parse(savedTasks) : [];
};

const Home: React.FC = () => {
  const [tasks] = useState<Task[]>(getLocalTask());

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  return (
    <Paper
      elevation={6}
      sx={{
        padding: 4,
        margin: '40px auto',
        maxWidth: '700px',
        backgroundColor: 'background.paper',
        borderRadius: 4,
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        align="center"
        sx={{
          mb: 3,
          color: 'primary.main',
          fontWeight: 'bold',
          textTransform: 'uppercase',
        }}
      >
        My Task List
      </Typography>

      <Box
        sx={{
          // width: '100%',
          bgcolor: '#f9f9f9',
          borderRadius: 2,
          boxShadow: 2,
          padding: 2,
        }}
      >
        <Typography
          variant="h6"
          align="center"
          sx={{ mb: 2, color: 'text.secondary' }}
        >
          Total Tasks: {tasks.length}
        </Typography>

        <List component="nav" aria-label="Todo List tasks">
          {tasks.length === 0 ? (
            <ListItem>
              <ListItemText
                primary="No tasks available!"
                sx={{ textAlign: 'center', color: 'text.disabled' }}
              />
            </ListItem>
          ) : (
            tasks.map((task) => (
              <ListItem
                key={task.id}
                sx={{
                  borderBottom: '1px dashed',
                  borderColor: 'divider',
                  paddingY: 2,
                  paddingX: 3,
                  '&:hover': {
                    backgroundColor: 'action.hover',
                    transition: '0.3s',
                    borderRadius: 2,
                  },
                }}
              >
                <ListItemText
                  primary={task.content}
                  sx={{ wordBreak: 'break-word', color: 'text.primary' }}
                />
              </ListItem>
            ))
          )}
        </List>
      </Box>
    </Paper>
  );
};

export default Home;
