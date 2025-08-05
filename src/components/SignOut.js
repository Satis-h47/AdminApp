import { Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { isLogin } from "../redux/actions";
import InteractiveList from "./List";
import DataTable from "./Table";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { styled } from '@mui/material/styles';
// import Button from '@mui/material/Button';
// import { createTheme } from '@mui/material/styles';

const defaultTheme = createTheme();
console.log(defaultTheme.palette);

const theme = createTheme({
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: 'dashed' },
          style: {
            border: '2px dashed gray',
            color: 'gray',
          },
        },
      ],
    },
  },
});
const CustomButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.main,
  borderRadius: 16,
  '&:hover': {
    backgroundColor: theme.palette.secondary.dark,
  },
}));

const second = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
  },
});
function MyButton(props) {
  return <Button {...props} sx={{ fontWeight: 'bold', px: 4 }} />;
}
export function SignOut(){
    const dispatch = useDispatch()
    return(
        <>
        <Button onClick={() => dispatch(isLogin())}>Log out</Button>
        {/* <InteractiveList/> */}
        <DataTable/>
        <Button sx={{ backgroundColor: 'primary.main', padding: 2 }}>
  Custom Button
</Button>
<ThemeProvider theme={second}>
  <Button variant="contained">Custom Themed Button</Button>
</ThemeProvider>
<CustomButton>Styled Button</CustomButton>
<ThemeProvider theme={theme}>
<Button variant="dashed">Dashed Button</Button>
</ThemeProvider>
<MyButton variant="contained">Extended Button</MyButton>

        </>
    )
}