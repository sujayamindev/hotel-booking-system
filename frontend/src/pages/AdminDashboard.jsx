import React, { useState, useEffect } from 'react';
import {
  Box, Typography, CssBaseline, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Grid, Card, CardContent, Divider, Avatar, List, ListItem, ListItemIcon, ListItemText, Drawer, IconButton, TextField, MenuItem, FormControlLabel, Switch, Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import {
  People as PeopleIcon,
  Hotel as HotelIcon,
  MeetingRoom as MeetingRoomIcon,
  BookOnline as BookOnlineIcon,
  Payment as PaymentIcon,
  Dashboard as DashboardIcon,
  Menu as MenuIcon,
  Add as AddIcon,
  Bed as BedIcon
} from '@mui/icons-material';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { getAllUsers, updateUser, deleteUser, createUser } from '../services/userService';
import { getHotels, getRooms, createHotel, updateHotel, deleteHotel, getRoomTypes, createRoomType, updateRoomType, deleteRoomType, createRoom, updateRoom, deleteRoom } from '../services/roomService';
import { getAllBookings } from '../services/bookingService';
import { getAllPayments } from '../services/paymentService';
import { useNavigate } from 'react-router-dom';

/**
 * AdminDashboard component for managing hotel booking system
 * Provides CRUD operations for users, hotels, rooms, bookings, and payments
 */

const drawerWidth = 240;

const sections = [
  { label: 'Overview', icon: <DashboardIcon /> },
  { label: 'Users', icon: <PeopleIcon /> },
  { label: 'Hotels', icon: <HotelIcon /> },
  { label: 'Room Types', icon: <BedIcon /> },
  { label: 'Rooms', icon: <MeetingRoomIcon /> },
  { label: 'Bookings', icon: <BookOnlineIcon /> },
  { label: 'Payments', icon: <PaymentIcon /> },
];

/**
 * Maps section labels to their corresponding service handlers
 * 
 * @param {string} section The section label
 * @returns {Object} Service handlers and configuration for the section
 */
function getEntityService(section) {
  switch (section) {
    case 'Users':
      return {
        getAll: getAllUsers,
        update: updateUser,
        create: createUser,
        delete: deleteUser,
        idField: 'userId',
        columns: [
          'userId',
          'firstName', 'lastName', 'email', 'phoneNumber', 'address1', 'address2', 'city', 'state', 'postalCode', 'country', 'userType', 'password'
        ]
      };
    case 'Hotels':
      return {
        getAll: getHotels,
        update: updateHotel,
        create: createHotel,
        delete: deleteHotel,
        idField: 'hotelId',
        columns: ['name', 'city', 'address']
      };
    case 'Rooms':
      return {
        getAll: getRooms,
        update: null,
        create: null,
        delete: deleteRoom,
        idField: 'roomId',
        columns: ['roomNumber', 'type', 'price']
      };
    case 'Bookings':
      return {
        getAll: getAllBookings,
        update: null,
        create: null,
        delete: null,
        idField: 'bookingId',
        columns: ['userId', 'roomId', 'date', 'status']
      };
    case 'Payments':
      return {
        getAll: getAllPayments,
        update: null,
        create: null,
        delete: null,
        idField: 'paymentId',
        columns: ['amount', 'method', 'status']
      };
    case 'Room Types':
      return {
        getAll: getRoomTypes,
        update: updateRoomType,
        create: createRoomType,
        delete: deleteRoomType,
        idField: 'roomTypeId',
        columns: ['typeName', 'description', 'price']
      };
    default:
      return {};
  }
}

const roomTypeColumnLabels = {
  roomTypeId: 'Room Type ID',
  hotelId: 'Hotel',
  type: 'Type',
  capacity: 'Capacity',
  totalRooms: 'Total Rooms',
  price: 'Price (USD)'
};

/**
 * EntityTable component for displaying and managing entity data
 * Supports filtering, sorting, and CRUD operations
 */
// "roomTypeId" -> "Room Type ID", "checkIn" -> "Check In"
const humanizeKey = (key) =>
  key
    .replace(/Id$/, ' ID')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (c) => c.toUpperCase());

function EntityTable({ section, data, onEdit, onDelete, onAdd, showAdd, loading, columns: propColumns, hotelMap, columnLabels, roomTypeMap }) {
  const [filter, setFilter] = useState('');
  const [filterCol, setFilterCol] = useState('ALL');
  const [sortCol, setSortCol] = useState('');
  const [sortDir, setSortDir] = useState('asc');

  if (!data.length) return <Typography>No data available.</Typography>;

  const userColumns = ['userId', 'firstName', 'lastName', 'email', 'userType'];
  const columns = propColumns
    ? propColumns
    : section === 'Users'
      ? userColumns.filter((col) => col in data[0])
      : Object.keys(data[0]);

  const filteredData = filter
    ? data.filter(row => {
        if (filterCol === 'ALL') {
          return columns.some(col =>
            String(row[col] ?? '')
              .toLowerCase()
              .includes(filter.toLowerCase())
          );
        } else {
          return String(row[filterCol] ?? '')
            .toLowerCase()
            .includes(filter.toLowerCase());
        }
      })
    : data;

  const sortedData = sortCol
    ? [...filteredData].sort((a, b) => {
        const aVal = a[sortCol] ?? '';
        const bVal = b[sortCol] ?? '';
        if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
        return 0;
      })
    : filteredData;

  const handleSort = (col) => {
    if (sortCol === col) {
      if (sortDir === 'asc') {
        setSortDir('desc');
      } else if (sortDir === 'desc') {
        setSortCol('');
        setSortDir('asc');
      }
    } else {
      setSortCol(col);
      setSortDir('asc');
    }
  };

  // Always show actions column and buttons
  const handleEditClick = (row) => {
    if (typeof onEdit === 'function') {
      onEdit(row);
    } else {
      // Optionally, show a message or do nothing
      // alert('Edit not implemented for this entity.');
    }
  };
  
  const handleDeleteClick = (row) => {
    let id;
    switch (section) {
      case 'Users':
        id = row.userId;
        break;
      case 'Hotels':
        id = row.hotelId;
        break;
      case 'Rooms':
        id = row.roomId;
        break;
      case 'Bookings':
        id = row.bookingId;
        break;
      case 'Payments':
        id = row.paymentId;
        break;
      case 'Room Types':
        id = row.roomTypeId;
        break;
      default:
        id = row.id || row._id;
    }
    if (typeof onDelete === 'function') {
      onDelete(id);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', mb: 1, gap: 1, position: 'relative' }}>
        <TextField
          select
          size="small"
          variant="outlined"
          value={filterCol}
          onChange={e => setFilterCol(e.target.value)}
          sx={{ width: 150 }}
        >
          <MenuItem value="ALL">All Columns</MenuItem>
          {columns.map(col => (
            <MenuItem key={col} value={col}>{humanizeKey(col)}</MenuItem>
          ))}
        </TextField>
        <TextField
          size="small"
          variant="outlined"
          placeholder={filterCol === 'ALL' ? 'Filter...' : `Filter by ${filterCol}`}
          value={filter}
          onChange={e => setFilter(e.target.value)}
          InputProps={{
            startAdornment: (
              <Box sx={{ color: 'action.active', mr: 1, display: 'flex', alignItems: 'center' }}>
                <span role="img" aria-label="search">🔍</span>
              </Box>
            ),
            endAdornment: filter && (
              <Button size="small" onClick={() => setFilter('')}>Clear</Button>
            )
          }}
          sx={{ width: 240 }}
        />
        {sortCol && (
          <Typography variant="caption" sx={{ ml: 1 }}>
            Sorted by <b>{sortCol}</b> ({sortDir})
          </Typography>
        )}
        {showAdd && !loading && section !== 'Bookings' && (
          <Box sx={{ ml: 'auto' }}>
            <Button variant="contained" color="primary" startIcon={<AddIcon />} onClick={onAdd}>
              {section === 'Users' ? 'Add User' : `Add ${section.slice(0, -1)}`}
            </Button>
          </Box>
        )}
      </Box>
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {columns.map((key) => (
                <TableCell
                  key={key}
                  sx={{ fontWeight: 700, cursor: 'pointer', bgcolor: sortCol === key ? 'primary.lighter' : 'inherit', transition: 'background 0.2s' }}
                  onClick={() => handleSort(key)}
                  title={`Sort by ${key}`}
                >
                  {columnLabels && columnLabels[key] ? columnLabels[key] : humanizeKey(key)}
                  {sortCol === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ''}
                </TableCell>
              ))}
              {/* Only show Actions column if not Rooms tab */}
              {section !== 'Rooms' && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedData.map((row) => {
              const rowKey = row.userId || row.id || row._id || JSON.stringify(row);
              return (
                <TableRow key={rowKey}>
                  {columns.map((col) => (
                    <TableCell key={`${rowKey}-${col}`}>
                      {/* Map roomTypeId to room type name in Rooms tab */}
                      {section === 'Rooms' && col === 'roomTypeId' && roomTypeMap && row[col]
                        ? roomTypeMap[row[col]]
                        : col === 'hotelId' && hotelMap && hotelMap[row[col]] && section !== 'Hotels'
                        ? hotelMap[row[col]]
                        : row[col]}
                    </TableCell>
                  ))}
                  {/* Only show Actions cell if not Rooms tab */}
                  {section !== 'Rooms' && (
                    <TableCell>
                      <>
                        {section !== 'Rooms' && (
                          <Button size="small" color="primary" onClick={() => handleEditClick(row)}>Edit</Button>
                        )}
                        <Button
                          size="small"
                          color="error"
                          onClick={() => handleDeleteClick(row)}
                        >
                          Delete
                        </Button>
                      </>
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

// Generic dialog for editing any entity, with user-specific logic
function EntityDialog({ open, columns, entity, onClose, onSave, title, loading, isUser }) {
  const [form, setForm] = React.useState(entity || {});
  const [error, setError] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');

  React.useEffect(() => {
    setForm(entity || {});
    setError('');
    setConfirmPassword('');
  }, [entity, open]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (e) => {
    setForm({ ...form, userType: e.target.checked ? 'admin' : 'guest' });
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isUser) {
      const requiredFields = [
        'firstName', 'lastName', 'email', 'phoneNumber', 'address1', 'city', 'state', 'postalCode', 'country'
      ];
      if (requiredFields.some(field => !form[field])) {
        setError('Please fill in all required fields.');
        return;
      }
      if ((form.password || confirmPassword) && form.password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      // Ensure userId is included when editing
      const userPayload = { ...form };
      if (entity && entity.userId) {
        userPayload.userId = entity.userId;
      }
      await onSave(isUser ? { ...userPayload, ...(form.password ? {} : { password: undefined }) } : form);
    } else {
      if (columns.some(col => !form[col])) {
        setError('Please fill in all fields.');
        return;
      }
      await onSave(form);
    }
    setError('');
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{title || (isUser ? (form.userId ? 'Edit User' : 'Add User') : 'Edit')}</DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <Grid container spacing={2} justifyContent="flex-start" alignItems="flex-start">
            {isUser ? (
              <>
                
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="First Name" name="firstName" value={form.firstName || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Last Name" name="lastName" value={form.lastName || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Email Address" name="email" type="email" value={form.email || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Phone Number" name="phoneNumber" type="tel" value={form.phoneNumber || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Street Address Line 1" name="address1" value={form.address1 || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Street Address Line 2" name="address2" value={form.address2 || ''} onChange={handleChange} fullWidth sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="City" name="city" value={form.city || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="State/Province" name="state" value={form.state || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Postal Code" name="postalCode" value={form.postalCode || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Country" name="country" value={form.country || ''} onChange={handleChange} fullWidth required sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label={form.userId ? 'New Password' : 'Password'} name="password" type="password" value={form.password || ''} onChange={handleChange} fullWidth required={!form.userId} sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12, sm: 6 }}><TextField size="small" label="Confirm Password" name="confirmPassword" type="password" value={confirmPassword} onChange={handleConfirmPasswordChange} fullWidth required={!form.userId || !!form.password} sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }} /></Grid>
                <Grid size={{ xs: 12 }} display="flex" alignItems="center" justifyContent="flex-start">
                  <FormControlLabel
                    control={<Switch checked={form.userType === 'admin'} onChange={handleRoleChange} color="primary" name="userType" />}
                    label="Is Admin?"
                  />
                </Grid>
              </>
            ) : (
              columns.map(col => (
                <Grid size={{ xs: 12, sm: 6 }} key={col} sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <TextField
                    size="small"
                    label={col.charAt(0).toUpperCase() + col.slice(1)}
                    name={col}
                    value={form[col] || ''}
                    onChange={handleChange}
                    fullWidth
                    required
                    sx={{ minWidth: { xs: 0, sm: 265 }, textAlign: 'left' }}
                  />
                </Grid>
              ))
            )}
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions>
        {error && <Typography color="error" sx={{ flexGrow: 1, textAlign: 'center' }}>{error}</Typography>}
        <Button onClick={onClose} color="secondary">Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" disabled={loading}>
          {loading ? (isUser ? (form.userId ? 'Saving...' : 'Adding...') : 'Saving...') : (isUser ? (form.userId ? 'Save' : 'Add') : 'Save')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// RoomType Add/Edit Dialog
function RoomTypeDialog({ open, roomType, onClose, onSave, loading, hotels, onDelete }) {
  const [form, setForm] = React.useState(roomType || {});
  const [error, setError] = React.useState('');
  React.useEffect(() => { setForm(roomType || {}); setError('');}, [roomType, open]);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    // Required fields for Room Types
    const requiredFields = [
      'hotelId', 'type', 'capacity', 'price', 'totalRooms', 'description', 'bedType', 'roomSizeSqft', 'viewType', 'imageUrl'
    ];
    for (let field of requiredFields) {
      if (!form[field] && form[field] !== 0) {
        setError('Please fill in all required fields.');
        return;
      }
    }
    setError('');
    onSave(form);
  };
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{form.roomTypeId ? 'Edit Room Type' : 'Add Room Type'}</DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField select label="Hotel" name="hotelId" size='small' value={form.hotelId} onChange={handleChange} fullWidth required sx={{minWidth: { xs: 0, sm: 265 }}}>
                {hotels.map(h => <MenuItem key={h.hotelId} value={h.hotelId}>{h.name}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Type" name="type" size='small' value={form.type} onChange={handleChange} fullWidth required sx={{minWidth: { xs: 0, sm: 265 }}}/>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Capacity" name="capacity" type="number" size='small' value={form.capacity} onChange={handleChange} fullWidth required sx={{width: 125}}/>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Price (USD)" name="price" type="number" size='small' value={form.price} onChange={handleChange} fullWidth required sx={{width: 125}}/>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Total Rooms" name="totalRooms" type="number" size='small' value={form.totalRooms} onChange={handleChange} fullWidth required sx={{width: 125}}/>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Room Size (sqft)" name="roomSizeSqft" type="number" size='small' value={form.roomSizeSqft} onChange={handleChange} fullWidth required sx={{width: 123}}/>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Bed Type" name="bedType" size='small' value={form.bedType} onChange={handleChange} fullWidth required sx={{minWidth: { xs: 0, sm: 265 }}}/>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="View Type" name="viewType" size='small' value={form.viewType} onChange={handleChange} fullWidth required sx={{minWidth: { xs: 0, sm: 265 }}}/>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField label="Description" name="description" size='small' value={form.description} onChange={handleChange} fullWidth required multiline minRows={4} sx={{minWidth: { xs: 0, sm: 545 }}}/>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField label="Image URL" name="imageUrl" size='small' value={form.imageUrl} onChange={handleChange} fullWidth required sx={{minWidth: { xs: 0, sm: 545 }}}/>
            </Grid>
            {/* Amenities checkboxes */}
            {['hasAc','hasWifi','hasTv','hasMinibar','hasBalcony','hasKitchenette','hasJacuzzi','hasSafe'].map(field => (
              <Grid size={{ xs: 6, sm: 3 }} key={field}>
                <FormControlLabel
                  control={<input type="checkbox" checked={!!form[field]} onChange={e => handleChange({ target: { name: field, type: 'checkbox', checked: e.target.checked } })} name={field} />} sx={{ marginLeft: 1 }}
                  label={field.replace('has',' ').replace(/([A-Z])/g,' $1').trim()}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions>
        {error && <Typography color="error" sx={{ flexGrow: 1, textAlign: 'center' }}>{error}</Typography>}
        <Button onClick={onClose} color="secondary">Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" disabled={loading}>
          {loading ? (form.roomTypeId ? 'Saving...' : 'Adding...') : (form.roomTypeId ? 'Save' : 'Add')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// Room Edit Dialog for Rooms tab
function RoomEditDialog({ open, room, onClose, onSave, loading }) {
  const [form, setForm] = React.useState(room || {});
  const [error, setError] = React.useState('');
  React.useEffect(() => { setForm(room || {}); setError(''); }, [room, open]);
  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.roomNumber || !form.status) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    onSave(form);
  };
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Edit Room</DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <TextField label="Room Number" name="roomNumber" size='small' value={form.roomNumber || ''} onChange={handleChange} fullWidth required sx={{ width: 150 }}/>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField select label="Status" name="status" size='small' value={form.status || ''} onChange={handleChange} fullWidth required sx={{ minWidth: 200 }}>
                <MenuItem value="Available">Available</MenuItem>
                <MenuItem value="Booked">Booked</MenuItem>
                <MenuItem value="Maintenance">Maintenance</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions>
        {error && <Typography color="error" sx={{ flexGrow: 1, textAlign: 'center' }}>{error}</Typography>}
        <Button onClick={onClose} color="secondary">Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" disabled={loading}>
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

const AdminDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear JWT token and user data from localStorage
    localStorage.removeItem('hbs_token');
    localStorage.removeItem('hbs_user');
    navigate('/login', { replace: true });
  };

  // Admin access check using JWT
  useEffect(() => {
    const token = localStorage.getItem('hbs_token');
    const userData = localStorage.getItem('hbs_user');
    
    // Check if user is logged in
    if (!token || !userData) {
      navigate('/login', { replace: true });
      return;
    }
    
    try {
      const user = JSON.parse(userData);
      // Check if userType is 'admin'
      if (user.userType !== 'admin') {
        navigate('/login', { replace: true });
      }
    } catch (error) {
      // Invalid user data, redirect to login
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  // State declarations
  const [tab, setTab] = useState(0);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ users: 0, hotels: 0, rooms: 0, bookings: 0, payments: 0 });
  const [userStats, setUserStats] = useState({ total: 0, admins: 0, guests: 0 });
  const [paymentTotal, setPaymentTotal] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roomChartData, setRoomChartData] = useState([
    { name: 'Booked', value: 0 },
    { name: 'Available', value: 0 },
  ]);
  const [monthlyBookingsData, setMonthlyBookingsData] = useState([]);
  const [editEntity, setEditEntity] = useState(null);
  const [editEntityOpen, setEditEntityOpen] = useState(false);
  const [editEntityColumns, setEditEntityColumns] = useState([]);
  const [editEntityTitle, setEditEntityTitle] = useState('');
  const [editEntityLoading, setEditEntityLoading] = useState(false);
  const [roomTypes, setRoomTypes] = useState([]);
  const [roomTypeLoading, setRoomTypeLoading] = useState(false);
  const [roomTypeDialogOpen, setRoomTypeDialogOpen] = useState(false);
  const [editRoomType, setEditRoomType] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [hotelMap, setHotelMap] = useState({});
  const [roomTypeMap, setRoomTypeMap] = useState({});
  const [roomDialogOpen, setRoomDialogOpen] = useState(false);
  const [editRoom, setEditRoom] = useState(null);
  const [roomEditLoading, setRoomEditLoading] = useState(false);

  // Fetch overview stats
  useEffect(() => {
    async function fetchStats() {
      try {
        const [users, hotelsData, rooms, bookings, payments] = await Promise.all([
          getAllUsers(), getHotels(), getRooms(), getAllBookings(), getAllPayments()
        ]);
        setHotels(hotelsData);
        setHotelMap(hotelsData.reduce((acc, h) => { acc[h.hotelId] = h.name; return acc; }, {}));
        setStats({ users: users.length, hotels: hotelsData.length, rooms: rooms.length, bookings: bookings.length, payments: payments.length });
        let admins = 0, guests = 0;
        users.forEach(u => { if (u.userType === 'admin') admins++; else guests++; });
        setUserStats({ total: users.length, admins, guests });
        setPaymentTotal(payments.reduce((sum, p) => sum + (typeof p.amount === 'number' ? p.amount : 0), 0));
        const bookedRoomIds = new Set(bookings.map(b => b.roomId));
        setRoomChartData([
          { name: 'Booked', value: bookedRoomIds.size },
          { name: 'Available', value: Math.max(0, rooms.length - bookedRoomIds.size) },
        ]);
        // Monthly bookings
        const now = new Date();
        const year = now.getFullYear();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyCounts = Array(12).fill(0);
        bookings.forEach(b => {
          if (b.date || b.checkIn) {
            const d = new Date(b.date || b.checkIn);
            if (d.getFullYear() === year) monthlyCounts[d.getMonth()]++;
          }
        });
        setMonthlyBookingsData(months.map((m, i) => ({ month: m, bookings: monthlyCounts[i] })));
      } catch (e) { /* ignore errors for overview */ }
    }
    fetchStats();
  }, []);

  // Fetch data for current tab
  useEffect(() => {
    if (tab === 0) return;
    async function fetchData() {
      setLoading(true); setError('');
      try {
        const service = getEntityService(sections[tab].label);
        if (service.getAll) {
          const result = await service.getAll();
          setData(result);
          if (sections[tab].label === 'Hotels') {
            setHotels(result);
            setHotelMap(result.reduce((acc, h) => { acc[h.hotelId] = h.name; return acc; }, {}));
          }
          // Fix: set roomTypes when Room Types tab is selected
          if (sections[tab].label === 'Room Types') {
            setRoomTypes(result);
          }
          // Fetch room types and build map for Rooms tab
          if (sections[tab].label === 'Rooms') {
            const roomTypesList = await getRoomTypes();
            setRoomTypeMap(roomTypesList.reduce((acc, rt) => { acc[rt.roomTypeId] = rt.type; return acc; }, {}));
          }
        }
      } catch {
        setError('Failed to fetch data.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [tab]);

  // Generalized handlers for add, edit, save, and delete for all tabs
  const handleEdit = (row) => {
    const section = sections[tab].label;
    const service = getEntityService(section);
    let entityEdit = { ...row };
    if (section === 'Users') entityEdit.password = '';
    setEditEntity(entityEdit);
    setEditEntityColumns(service.columns);
    setEditEntityTitle(`Edit ${section.slice(0, -1)}`);
    setEditEntityOpen(true);
  };
  const handleAdd = () => {
    const section = sections[tab].label;
    const service = getEntityService(section);
    const emptyEntity = service.columns.reduce((acc, col) => { acc[col] = ''; return acc; }, {});
    setEditEntity(emptyEntity);
    setEditEntityColumns(service.columns);
    setEditEntityTitle(`Add ${section.slice(0, -1)}`);
    setEditEntityOpen(true);
  };
  const handleEditSave = async (updatedEntity) => {
    const section = sections[tab].label;
    const service = getEntityService(section);
    setEditEntityLoading(true);
    try {
      if (service.update && updatedEntity[service.idField]) {
        // Edit existing entity
        await service.update(updatedEntity[service.idField], updatedEntity);
      } else if (service.create) {
        // Add new entity (no id yet)
        // Remove userId if it's empty or undefined
        const entityToCreate = { ...updatedEntity };
        if (service.idField && (!entityToCreate[service.idField] || entityToCreate[service.idField] === '')) {
          delete entityToCreate[service.idField];
        }
        await service.create(entityToCreate);
      }
      setEditEntityOpen(false);
      if (service.getAll) {
        setLoading(true);
        const entities = await service.getAll();
        setData(entities);
      }
    } catch (err) {
      setError('Failed to save changes.');
    } finally {
      setEditEntityLoading(false);
      setLoading(false);
    }
  };

  const handleAddSave = async (newEntity) => {
    const section = sections[tab].label;
    const service = getEntityService(section);
    setEditEntityLoading(true);
    try {
      if (service.create) {
        await service.create(newEntity);
      }
      setEditEntityOpen(false);
      if (service.getAll) {
        setLoading(true);
        const entities = await service.getAll();
        setData(entities);
      }
    } catch (err) {
      setError('Failed to add entity.');
    } finally {
      setEditEntityLoading(false);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const section = sections[tab].label;
    const service = getEntityService(section);
    if (!service.delete) return;
    // Confirmation dialog
    const confirmed = window.confirm(`Are you sure you want to delete this ${section.slice(0, -1)}? This action cannot be undone.`);
    if (!confirmed) return;
    setLoading(true);
    setError('');
    try {
      await service.delete(id);
      if (service.getAll) {
        const entities = await service.getAll();
        setData(entities);
      }
    } catch (err) {
      setError(typeof err === 'string' ? err : (err && err.message) || 'Failed to delete entity.');
    } finally {
      setLoading(false);
    }
  };

  // Handler for editing a room type
  const handleEditRoomType = (roomType) => {
    setEditRoomType(roomType);
    setRoomTypeDialogOpen(true);
  };

  // Handler for adding a new room type
  const handleAddRoomType = () => {
    setEditRoomType(null);
    setRoomTypeDialogOpen(true);
  };

  // Handler for editing a room (Rooms tab)
  const handleEditRoom = (room) => {
    setEditRoom(room);
    setRoomDialogOpen(true);
  };

  // Handler for saving room edit (Rooms tab)
  const handleSaveRoom = async (room) => {
    setRoomEditLoading(true);
    try {
      // Only update roomNumber and status
      await updateRoom(room.roomId, { roomNumber: room.roomNumber, status: room.status });
      // Refresh rooms list
      const updatedRooms = await getRooms();
      setData(updatedRooms);
      setRoomDialogOpen(false);
    } catch (err) {
      setError('Failed to update room.');
    } finally {
      setRoomEditLoading(false);
    }
  };

  // Handler for saving (add/edit) a room type
  const handleSaveRoomType = async (roomType) => {
    setRoomTypeLoading(true);
    try {
      if (roomType.roomTypeId) {
        // Edit existing room type
        await updateRoomType(roomType.roomTypeId, roomType);
      } else {
        // Add new room type
        await createRoomType(roomType);
      }
      // Refresh room types list
      const updatedRoomTypes = await getRoomTypes();
      setRoomTypes(updatedRoomTypes);
      setRoomTypeDialogOpen(false);
    } catch (err) {
      setError('Failed to save room type.');
    } finally {
      setRoomTypeLoading(false);
    }
  };

  // Handler for deleting a room type
  const handleDeleteRoomType = async (roomTypeId) => {
    const confirmed = window.confirm('Are you sure you want to delete this room type? This will also delete all associated rooms. This action cannot be undone.');
    if (!confirmed) return;
    setRoomTypeLoading(true);
    setError('');
    try {
      await deleteRoomType(roomTypeId);
      // Refresh both room types and rooms lists
      const updatedRoomTypes = await getRoomTypes();
      setRoomTypes(updatedRoomTypes);
      const updatedRooms = await getRooms();
      setRooms(updatedRooms);
      // Show success message
      setError('Room type and associated rooms deleted successfully.');
      setTimeout(() => setError(''), 3000);
    } catch (err) {
      const errorMsg = err?.response?.data || err?.message || 'Failed to delete room type.';
      setError(typeof errorMsg === 'string' ? errorMsg : 'Failed to delete room type.');
    } finally {
      setRoomTypeLoading(false);
    }
  };

  // Card data for overview
  const overviewCards = [
    {
      label: 'Users',
      value: userStats.total,
      icon: <PeopleIcon sx={{ fontSize: 40 }} />, 
      color: 'primary.main',
      bg: 'primary.light',
      border: 'primary.dark',
    },
    {
      label: 'Hotels',
      value: stats.hotels,
      icon: <HotelIcon sx={{ fontSize: 40 }} />, 
      color: 'primary.main',
      bg: 'primary.light',
      border: 'primary.dark',
    },
    {
      label: 'Rooms',
      value: stats.rooms,
      icon: <MeetingRoomIcon sx={{ fontSize: 40 }} />, 
      color: 'primary.main',
      bg: 'background.light',
      border: 'primary.dark',
    },
    {
      label: 'Bookings',
      value: stats.bookings,
      icon: <BookOnlineIcon sx={{ fontSize: 40 }} />, 
      color: 'primary.main',
      bg: 'primary.light',
      border: 'primary.dark',
    },
    {
      label: 'Total',
      value: paymentTotal.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      icon: <PaymentIcon sx={{ fontSize: 40 }} />, 
      color: 'primary.main',
      bg: 'background.light',
      border: 'primary.dark',
    },
  ];

  // Sidebar content
  const drawer = (
    <Box sx={{ height: '100%', bgcolor: 'background.paper', display: 'flex', flexDirection: 'column', borderRight: 1, borderColor: 'border.main', overflow: 'clip' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
          <DashboardIcon />
        </Avatar>
        <Typography variant="h6" fontWeight={700} color="primary.main">Dashboard</Typography>
      </Box>
      <List>
        {sections.map((item, idx) => (
          <ListItem button key={item.label} selected={tab === idx} onClick={() => { setTab(idx); setMobileOpen(false); }} sx={{ borderRadius: 2, mb: 1, mx: 1, bgcolor: tab === idx ? 'primary.light' : 'inherit', '&:hover': { bgcolor: 'primary.lighter' }, borderTop: tab === idx ? 1 : 0, borderBottom: tab === idx ? 1 : 0, borderLeft: tab === idx ? 1 : 0, borderColor: 'border.main' }}>
            <ListItemIcon sx={{ color: tab === idx ? 'primary.main' : 'text.secondary' }}>{item.icon}</ListItemIcon>
            <ListItemText
              primary={item.label}
              slotProps={{
                primary: { fontWeight: tab === idx ? 700 : 500 }
              }}
            />
          </ListItem>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Box sx={{ p: 2, display: 'flex', gap: 1 }}>
        <Button variant="outlined" onClick={() => navigate(-1)} fullWidth>
          Go Back
        </Button>
        <Button variant="contained" onClick={handleLogout} fullWidth sx={{background: 'primary.main'}}>
          Logout
        </Button>
      </Box>
      <Box sx={{ p: 2, textAlign: 'center', fontSize: 13, color: 'text.secondary' }}>
        © {new Date().getFullYear()} Hotel Booking System
      </Box>
    </Box>
  );

  // Render
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'primary.light', display: 'flex' }}>
      <CssBaseline />
      {/* Sidebar */}
      <Box component="nav" sx={{ width: { xs: 0, sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        {/* Mobile menu button */}
        <IconButton color="primary" aria-label="open drawer" edge="start" onClick={() => setMobileOpen(true)} sx={{ display: { sm: 'none' }, position: 'fixed', top: 12, left: 12, zIndex: 1200, bgcolor: 'background.paper', boxShadow: 1, '&:hover': { bgcolor: 'background.paper' } }}>
          <MenuIcon />
        </IconButton>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ display: { xs: 'block', sm: 'none' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth } }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{ display: { xs: 'none', sm: 'block' }, '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: 0, bgcolor: 'background.paper' } }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, p: { xs: 2, md: 4 }, pt: { xs: 9, sm: 2, md: 4 }, mx: { sm: 5 }, minHeight: '100vh', transition: 'margin 0.3s' }}>
        {tab === 0 ? (
          <>
            <Box sx={{ mb: 3, mt: 1 }}>
              <Typography variant="h4" fontWeight={800} color="primary.main" sx={{ letterSpacing: 1, mb: 1 }}>
                Welcome, Admin
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                Here is a quick overview of your hotel booking system's key metrics.
              </Typography>
            </Box>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 3 }}>
              {overviewCards.map((card, idx) => (
                <Box key={card.label}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 4,
                      boxShadow: '0 4px 24px 0 rgba(0,0,0,0.08)',
                      textAlign: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                      height: 200,
                      width: '100%',
                      bgcolor: `linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)`,
                      color: (theme) => theme.palette[card.color.split('.')[0]][card.color.split('.')[1]],
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      cursor: 'pointer',
                      '&:hover': {
                        transform: 'translateY(-8px) scale(1.045)',
                        boxShadow: '0 8px 32px 0 rgba(0,0,0,0.16)',
                        bgcolor: `linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)`,
                      },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Box sx={{
                      mb: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
                    }}>
                      {card.icon}
                    </Box>
                    <Typography variant="h3" fontWeight={900} mb={0} sx={{ fontSize: String(card.value).length > 6 ? 26 : 36 }}>
                      {card.value}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={700} sx={{ opacity: 0.9, letterSpacing: 0.5 }}>
                      {card.label}
                    </Typography>
                  </Paper>
                </Box>
              ))}
            </Box>
            {/* Room Booked vs Available Chart */}
            <Grid container spacing={3} justifyContent="left" alignItems="stretch" sx={{ mt: 5 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 4, boxShadow: 2, width: '100%', maxWidth: 360, mx: 'auto' }}>
                  <Typography variant="h6" fontWeight={700} color="primary.main" sx={{ mb: 2, textAlign: 'center' }}>
                    Room Status Overview
                  </Typography>
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie
                        data={roomChartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        label
                      >
                        <Cell key="Booked" fill="#fb8500" />
                        <Cell key="Available" fill="#2f6b63" />
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ p: 3, bgcolor: 'background.paper', borderRadius: 4, boxShadow: 2, width: '100%', maxWidth: 780, mx: 'auto' }}>
                  <Typography variant="h6" fontWeight={700} color="primary.main" sx={{ mb: 2, textAlign: 'center' }}>
                    Monthly Bookings ({new Date().getFullYear()})
                  </Typography>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={monthlyBookingsData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis allowDecimals={false} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="bookings" fill="#1b3a36" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </Grid>
            </Grid>
          </>
        ) : (
          <Box>
            {loading ? (
              <Typography>Loading...</Typography>
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              sections[tab].label === 'Room Types' ? (
                <EntityTable
                  section="Room Types"
                  data={roomTypes}
                  onEdit={handleEditRoomType}
                  onDelete={row => {
                    // For Room Types, row may be the full object or just the id
                    if (row && typeof row === 'object' && row.roomTypeId) {
                      handleDeleteRoomType(row.roomTypeId);
                    } else if (typeof row === 'string' || typeof row === 'number') {
                      handleDeleteRoomType(row);
                    } else {
                      // fallback: try to find id
                      handleDeleteRoomType(row?.id || row?._id);
                    }
                  }}
                  onAdd={handleAddRoomType}
                  showAdd={true}
                  loading={roomTypeLoading}
                  columns={['roomTypeId', 'hotelId', 'type', 'capacity', 'totalRooms', 'price']}
                  hotelMap={hotelMap}
                  columnLabels={roomTypeColumnLabels}
                />
              ) : sections[tab].label === 'Rooms' ? (
                <EntityTable
                  section="Rooms"
                  data={data}
                  onEdit={handleEditRoom}
                  // No Delete button for Rooms
                  showAdd={false}
                  loading={loading}
                  hotelMap={hotelMap}
                  roomTypeMap={roomTypeMap}
                />
              ) : (
                <EntityTable
                  section={sections[tab].label}
                  data={data}
                  onEdit={sections[tab].label === 'Users' ? handleEdit : handleEdit}
                  onDelete={handleDelete}
                  onAdd={
                    sections[tab].label === 'Users'
                      ? handleAdd
                      : handleAdd
                  }
                  showAdd={tab > 0 && tab <= 5}
                  loading={loading}
                  hotelMap={hotelMap}
                  roomTypeMap={sections[tab].label === 'Rooms' ? roomTypeMap : undefined}
                />
              )
            )}
          </Box>
        )}
        {(tab === 1 || editEntityOpen) && (
          <EntityDialog
            open={editEntityOpen}
            columns={editEntityColumns}
            entity={editEntity}
            onClose={() => setEditEntityOpen(false)}
            onSave={sections[tab].label === 'Users' ? handleEditSave : handleEditSave}
            title={editEntityTitle}
            loading={editEntityLoading}
            isUser={sections[tab].label === 'Users'}
          />
        )}
        {sections[tab].label === 'Room Types' && (
          <RoomTypeDialog
            open={roomTypeDialogOpen}
            roomType={editRoomType}
            onClose={() => setRoomTypeDialogOpen(false)}
            onSave={handleSaveRoomType}
            loading={roomTypeLoading}
            hotels={hotels}
            onDelete={async (id) => {
              setRoomTypeLoading(true);
              await handleDeleteRoomType(id);
              setRoomTypeDialogOpen(false);
              setRoomTypeLoading(false);
            }}
          />
        )}
        {/* Room Edit Dialog for Rooms tab */}
        {sections[tab].label === 'Rooms' && (
          <RoomEditDialog
            open={roomDialogOpen}
            room={editRoom}
            onClose={() => setRoomDialogOpen(false)}
            onSave={handleSaveRoom}
            loading={roomEditLoading}
          />
        )}
      </Box>
    </Box>
  );
};

export default AdminDashboard;
