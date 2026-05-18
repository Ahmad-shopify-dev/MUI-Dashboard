import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputBase from '@mui/material/InputBase';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import { Stack, Button, Badge, Avatar } from '@mui/material';
import { ChatBubbleOutlineOutlined, ChatBubbleOutlineRounded, NotificationsNoneOutlined } from '@mui/icons-material';

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: '50px',
    backgroundColor: theme.palette.common.white,
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(1),
        width: 'auto',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    maxWidth: '25ch',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    },
}));

function TopBar() {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" sx={{ backgroundColor: 'transparent', color: 'inherit', boxShadow: 'none', padding: 'none !important', }}>
                <Toolbar disableGutters sx={{ minHeight: 'auto !important' }}>
                    <Typography
                        variant="h6"
                        noWrap
                        component="div"
                        sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
                    >
                        Dashboard
                    </Typography>
                    <Box spacing={1} sx={{ display: 'flex', direction: { sm: 'column', lg: 'row', md: 'row'  }, gap: '8px', }}>
                        <Stack direction='row' spacing={1}>
                            <Search>
                                <SearchIconWrapper>
                                    <SearchIcon />
                                </SearchIconWrapper>
                                <StyledInputBase
                                    placeholder="Search anything..."
                                    inputProps={{ 'aria-label': 'search' }}
                                />
                            </Search>
                            <Button variant='contained' size='md' fontSize="sm" sx={{
                                backgroundColor: '#000',
                                color: '#fff',
                                borderRadius: '50px'
                            }}>Create</Button>
                        </Stack>
                        <Stack direction='row' spacing={1}>
                            <Badge badgeContent={3} color="warning" overlap='circular'>
                                <IconButton sx={{ backgroundColor: '#fefefe', }}>
                                    <NotificationsNoneOutlined />
                                </IconButton>
                            </Badge> 
                            <IconButton fontSize='sm' sx={{ backgroundColor: '#fefefe' }}>
                                <ChatBubbleOutlineRounded />
                            </IconButton>
                            <Avatar alt="Travis Howard" src="https://images.unsplash.com/photo-1654110455429-cf322b40a906?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
                        </Stack>
                    </Box>
                </Toolbar>
            </AppBar>
        </Box>
    );
}

export default TopBar
