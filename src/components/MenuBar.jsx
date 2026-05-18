import * as React from 'react';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import MuiDrawer from '@mui/material/Drawer';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import CloseIcon from '@mui/icons-material/Close';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import { Dashboard, Menu, MoneyOffOutlined, PeopleOutlined, ProductionQuantityLimitsSharp, Shop2Outlined } from '@mui/icons-material';
import { Button } from '@mui/material';
import SyncOutlinedIcon from '@mui/icons-material/SyncOutlined';
import { NavLink } from 'react-router';

const drawerWidth = 240;

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
    ({ theme }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: 'nowrap',
        boxSizing: 'border-box',
        position: 'unset !important',
        height: '100vh',
        padding: '1.5rem 1rem',
        variants: [
            {
                props: ({ open }) => open,
                style: {
                    ...openedMixin(theme),
                    '& .MuiDrawer-paper': {
                        ...openedMixin(theme),
                        borderRight: 'none',
                        backgroundColor: 'transparent !important',
                    },
                },
            },
            {
                props: ({ open }) => !open,
                style: {
                    ...closedMixin(theme),
                    '& .MuiDrawer-paper': {
                        ...closedMixin(theme),
                        borderRight: 'none',
                        backgroundColor: 'transparent !important'
                    },
                },
            },
        ],
    }),
);

function MenuBar() {
    const theme = useTheme();
    const [open, setOpen] = React.useState(true);

    return (
        <Box sx={{ display: 'flex', height: '100vh' }}>
            <Drawer variant="permanent" open={open}>
                <DrawerHeader sx={[
                    {
                        minHeight: 48,
                        px: 1,
                    },
                ]}>
                    <IconButton onClick={() => setOpen(prev => !prev)}>
                        {
                            open ? <CloseIcon /> : <Menu /> 
                        }
                    </IconButton>
                </DrawerHeader>
                <List>
                    {['Dashboard', 'Products', 'Customers', 'Shop', 'Income', 'Promote'].map((text, index) => (
                        <ListItem key={text} disablePadding sx={{ display: 'block' }}>
                            <NavLink to={text === 'Dashboard'? '/': text.toLocaleLowerCase()} className={({ isActive }) => isActive ? 'active': 'normal'} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <ListItemButton
                                    sx={[
                                        {
                                            minHeight: 48,
                                            px: 2,
                                        },
                                        open
                                            ? {
                                                justifyContent: 'initial',
                                            }
                                            : {
                                                justifyContent: 'center',
                                            },
                                    ]}>
                                    <ListItemIcon
                                        sx={[
                                            {
                                                minWidth: 0,
                                                justifyContent: 'center',
                                            },
                                            open
                                                ? {
                                                    mr: 3,
                                                }
                                                : {
                                                    mr: 'auto',
                                                },
                                        ]}>
                                        {icons[text]}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={text}
                                        sx={[
                                            open
                                                ? {
                                                    opacity: 1,
                                                }
                                                : {
                                                    opacity: 0,
                                                },
                                        ]}
                                    />
                                </ListItemButton>
                            </NavLink>
                        </ListItem>
                    ))}
                </List>
            </Drawer>
        </Box>
    );
}


export default MenuBar

const icons = {
    'Dashboard': <Dashboard />, 
    'Products': <ProductionQuantityLimitsSharp />, 
    'Customers': <PeopleOutlined />, 
    'Shop': <Shop2Outlined />, 
    'Income': <MoneyOffOutlined />, 
    'Promote': <SyncOutlinedIcon />,
}
