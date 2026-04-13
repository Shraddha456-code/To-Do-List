import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  IconButton,
  useTheme
} from '@mui/material';
import { Link } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';

const Header: React.FC = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const theme = useTheme();

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const navButtonStyle = {
    color: 'inherit',
    fontWeight: 'bold',
    textTransform: 'none',
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
      color: theme.palette.secondary.dark,
    },
  };

  const linkStyle = {
    textDecoration: 'none',
    color: 'inherit',
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        mb: 3,
        background: 'linear-gradient(to right, #3f51b5,rgb(72, 81, 177))',
        boxShadow: 3,
      }}
    >
      <Toolbar>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <Typography variant="h6" color="inherit" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            My To-Do List
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2 }}>
            <Link to="/" style={linkStyle}>
              <Button sx={navButtonStyle}>Home</Button>
            </Link>
            <Link to="/addTasks" style={linkStyle}>
              <Button sx={navButtonStyle}>Add Task</Button>
            </Link>
            <Link to="/updateTasks" style={linkStyle}>
              <Button sx={navButtonStyle}>Update Tasks</Button>
            </Link>
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton color="inherit" onClick={handleMenuOpen}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                style: {
                  width: 200,
                  padding: '8px 0',
                },
              }}
            >
              <MenuItem onClick={handleMenuClose}>
                <Link to="/" style={linkStyle}>Home</Link>
              </MenuItem>
              <MenuItem onClick={handleMenuClose}>
                <Link to="/addTasks" style={linkStyle}>Add Task</Link>
              </MenuItem>
              <MenuItem onClick={handleMenuClose}>
                <Link to="/updateTasks" style={linkStyle}>Update Tasks</Link>
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
