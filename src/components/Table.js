import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';

const columns = [
    { field: 'id', headerName: 'ID',   flex: 1, // instead of width
//   minWidth: 100,
},
    { field: 'firstname', headerName: 'First name',   flex: 1, // instead of width
//   minWidth: 100,
},
    { field: 'lastname', headerName: 'Last name',   flex: 1, // instead of width
//   minWidth: 100, 
},
    {
        field: 'age',
        headerName: 'Age',
        // type: 'number',
          flex: 1, // instead of width
//   minWidth: 100,
    },
    {
        field: 'fullName',
        headerName: 'Full name',
        description: 'This column has a value getter and is not sortable.',
        sortable: false,
          flex: 1, // instead of width
//   minWidth: 100,
        valueGetter: (value, row) => `${row.firstname || ''} ${row.lastname || ''}`,
    },
];

const rows = [
    { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
    { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
    { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
    { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
    { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
    { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
    { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
    { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
    { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

const paginationModel = { page: 0, pageSize: 5 };

export default function DataTable() {
    const [selectedRowIds, setSelectedRowIds] = React.useState([]);
    const [selectedRows, setSelectedRows] = React.useState([]);

    const handleSelectionChange = (newSelection) => {
        console.log(newSelection.ids)
        for (const x of newSelection.ids) {
            console.log(rows[x])
        }
        // setSelectedRowIds(newSelection);
        // const selectedData = rows.filter((row) => newSelection.includes(row.id));
        // setSelectedRows(selectedData);
        // console.log('Selected Rows:', selectedData);
    };

    const [data, setData] = React.useState('')
    React.useEffect(() => {
        async function UsersData() {
            let userToken = await localStorage.getItem('userToken')
            // .then(userToken =>{
            // return
            fetch('http://192.168.0.104:8008/Home/users', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Content-Type': 'application/json'
                }
            })
                // })
                .then((response) => response.json())
                .then((data) => setData(data))
                .catch((error) => console.log('error', error))
        }
        UsersData()
    }, [])


    return (
        <Paper sx={{ height: "100%", width: '100%', boxShadow: 0}}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{ pagination: { paginationModel } }}
                pageSizeOptions={[5, 10]}
                autoPageSize
                checkboxSelection
                disableColumnMenu
                disableColumnResize
                disableColumnSorting
                // showCellVerticalBorder
                // showColumnVerticalBorder
                // showToolbar
                hideFooterSelectedRowCount
                // disableColumnSelector
                hideFooterPagination
                autoHeight
                slots={{ footer: () => null }}
                // pagination={false}
                onRowSelectionModelChange={handleSelectionChange}
                sx={{
                    border: 0,
                    '& .MuiDataGrid-columnHeaders': {
                    //     backgroundColor: 'red',
                    //     color: 'orange',
                    //     fontSize: '16px',
                        borderBottom: 'none !important', // removes column header bottom border
                        // borderColor:'white'
                    },
                    '& .MuiDataGrid-columnHeader': {
                    borderBottom: 'none !important', // Needed to override .MuiDataGrid-row--borderBottom
                    },
                    // '& .MuiDataGrid-columnHeaderTitleContainer': {
                    //     backgroundColor: 'pink'
                    // },
                    '& .MuiDataGrid-cell': {
                    //     // backgroundColor:'black',
                    //     color: 'green',
                        // borderBottom: 'none',
                        borderTop: 'none',
                        // borderColor:'white'
                    },
                    //   '& .MuiDataGrid-row': {
                        // borderTop: 'none',
                        // borderBottom: 'none', // remove row bottom border
                    // },
                    // '& .MuiDataGrid-row:hover': {
                    //     backgroundColor: 'red',
                    // },
                    // '& .MuiCheckbox-root': {
                    //     color: 'yellow',
                    // },
                    // '& .MuiDataGrid-selectedRowCount': {
                    //     color: 'purple',
                    // },
                    '& .MuiDataGrid-filler': {
                    borderBottom: 'none !important', // still safe to include
                    // borderTop:'none'
                    },
                    '& .MuiDataGrid-iconSeparator': {
                        display:'none'
                    },
                      '& .MuiDataGrid-footerContainer': {
                        borderTop: 'none !important', // removes footer top border
                    },
                }}
            />
        </Paper>
    );
}