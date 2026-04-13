import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Paper,
  Grid,
  Typography
} from '@mui/material';

interface AddTaskProps {
  setTasks: React.Dispatch<React.SetStateAction<{ id: number; content: string }[]>>;
}

const AddTask: React.FC<AddTaskProps> = ({ setTasks }) => {
  const [newTask, setNewTask] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewTask(event.target.value);
    if (error) setError(null);
  };

  const handleAddTask = () => {
    if (!newTask.trim()) {
      setError('Task cannot be empty!');
      return;
    }
    const newTaskObj = { id: Date.now(), content: newTask };
    setTasks((prevTasks) => [...prevTasks, newTaskObj]);
    setNewTask('');
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <Box
      sx={{
        marginTop: 6,
        display: 'flex',
        justifyContent: 'center',
        px: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          padding: 4,
          width: '100%',
          maxWidth: 600,
          borderRadius: 3,
          backgroundColor: '#fefefe',
        }}
      >
        <Typography variant="h6" gutterBottom align="center" color="primary">
          Add a New Task
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="New Task"
              variant="outlined"
              value={newTask}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              placeholder="Enter your task here..."
              error={Boolean(error)}
              helperText={error}
              sx={{
                backgroundColor: '#fff',
              }}
            />
          </Grid>

          <Grid item xs={12} display="flex" justifyContent="center">
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddTask}
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 'bold',
                borderRadius: 2,
                textTransform: 'none',
                boxShadow: 2,
              }}
            >
              Add Task
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default AddTask;
