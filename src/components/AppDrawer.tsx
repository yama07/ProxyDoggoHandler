import { Pets, Traffic, Tune } from "@mui/icons-material";
import { Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { Link, useLocation } from "react-router";

const contents = [
  {
    key: "profiles",
    text: "Profiles",
    href: "/preferences/profiles",
    icon: <Pets />,
  },
  {
    key: "proxy-server",
    text: "Proxy",
    href: "/preferences/proxy-server",
    icon: <Traffic />,
  },
  {
    key: "appearance",
    text: "Appearance",
    href: "/preferences/appearance",
    icon: <Tune />,
  },
] as const;

const contentKeys = contents.map((v) => v.key);
export type MenuContentType = (typeof contentKeys)[number];

const AppDrawer: React.FC = () => {
  const location = useLocation();

  console.log(location.pathname);
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: (theme) => theme.spacing(24),
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: (theme) => theme.spacing(24),
          pt: (theme) => theme.spacing(8),
          boxSizing: "border-box",
        },
      }}
    >
      <Box sx={{ overflow: "auto" }}>
        <List>
          {contents.map((content) => (
            <ListItemButton
              key={content.key}
              selected={location.pathname === content.href}
              component={Link}
              to={content.href}
            >
              <ListItemIcon>{content.icon}</ListItemIcon>
              <ListItemText primary={content.text} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default AppDrawer;
