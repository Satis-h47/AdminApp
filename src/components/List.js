import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';

let data = [0, 2, 3, 4]
const Demo = styled('div')(({ theme }) => ({
  backgroundColor: (theme.vars || theme).palette.background.paper,
}));

export default function InteractiveList() {

  return (
    <Box sx={{ flexGrow: 1, maxWidth: 752 }}>
          <Demo>
            <List>
                {data.map((data)=><ListItem>
                  <ListItemText
                    primary={data}
                  />
                </ListItem>)}
            </List>
          </Demo>
    </Box>
  );
}
