// src/pages/Archive.js

import { Box, Collapse, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, CircularProgress } from '@mui/material';
import React, { useMemo, useState } from 'react';

// Import custom hook for fetching data
import useArchiveData from '../hooks/useArchiveData';

// Import icons
import micIcon from '../assets/images/mic-Icon.svg';
import copyIcon from '../assets/images/copy-Icon.svg';
import delIcon from '../assets/images/del-icon.svg';
import downloadIcon from '../assets/images/download-Icon.svg';
import wordIcon from '../assets/images/Word-icon.svg';
import uploadIcon from '../assets/images/upload-Icon.svg';
import chainIcon from '../assets/images/chain-Icon.svg';
import rightArrowIcon from '../assets/images/right-arrow-icon.svg';
import leftArrowIcon from '../assets/images/left-arrow-icon.svg';
import TimeIcon from '../assets/images/time-icon.svg';
import TextIcon from '../assets/images/text-icon.svg';

// Import child component
import TranscriptTabs from '../components/TranscriptTabs';
import { deleteRequest } from '../api/api';

const Archive = () => {
  const [expandedRowId, setExpandedRowId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Fetch data using custom hook
  const { dataa, loading, error, refresh } = useArchiveData();

  // Toggle row expansion
  const handleRowClick = (id) => {
    setExpandedRowId(expandedRowId === id ? null : id);
  };

  // Handle pagination
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      setExpandedRowId(null);
    }
  };
  
  // Copy file URL to clipboard
  const handleCopyClick = async (e, url) => {
    e.stopPropagation(); 

    try {
      await navigator.clipboard.writeText(url);
      alert("File link copied successfully ✅");
    } catch (error) {
      console.error("Copy failed:", error);
      alert("Failed to copy link ❌");
    }
  };

  // Download file
  const handleDownloadClick = (e, url, filename) => {
    e.stopPropagation();

    try {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename || 'file';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Error ❌');
    }
  };

  // Export to Word (TODO: implement)
  const handleWordClick = (e) => {
    e.stopPropagation();
    console.log('Word button clicked');
    // TODO: Implement Word export logic
  };

  // Delete file
  const handleDeleteClick = async (id, e) => {
    e.stopPropagation();
    try {
      await deleteRequest(id);
      alert("Deleted ✅");
      // Refresh data after deletion
      await refresh();
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Error ❌");
    }
  };

  // Format date to Persian format
  const formatDate = (dateString) => {
    const date = new Date(dateString).toLocaleDateString("fa-IR");
    return date.replace(/\//g, '-');
  };

  // Get file type and icon based on extension
  const getFileInfo = (filename) => {
    if (!filename) return { icon: null, type: "Unknown" };
    const extension = filename.split(".").pop().toLowerCase();

    switch (extension) {
      case "mp3":
        return { icon: uploadIcon, type: "mp3", color: "#ffffff", backgroundcolor: "#118AD3" };
      case "wav":
      case "webm":
        return { icon: micIcon, type: "wav", color: "#ffffff", backgroundcolor: "#00BA9F" };
      case "m4a":
      case "mp4":
        return { icon: chainIcon, type: "m4a", color: "#ffffff", backgroundcolor: "#FF1654" };
      default:
        return { icon: null, type: "Unknown" };
    }
  };

  // Calculate total pages for pagination
  const totalPages = useMemo(() => Math.ceil((dataa?.length || 0) / itemsPerPage), [dataa]);

  // Get data for the current page
  const currentData = useMemo(() => {
    if (!dataa) return [];
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return dataa.slice(startIndex, endIndex);
  }, [dataa, currentPage, itemsPerPage]);

  // Get data of the currently expanded row
  const activeRowData = useMemo(() => dataa?.find((item) => item.id === expandedRowId), [dataa, expandedRowId]);

  // Generate page numbers for pagination
  const generatePageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) pages.push(i);
        pages.push('...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...');
        for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pages;
  };

  // Styles
  const headerCellStyle = { fontFamily: 'IRANYekan, sans-serif', fontWeight: 400, fontSize: '14px', lineHeight: '100%', letterSpacing: 0 };
  const bodyTextStyles = { fontFamily: 'IRANYekan', fontWeight: 300, fontSize: '16px', lineHeight: '100%', letterSpacing: 0 };
  const bodyNumberStyles = { fontFamily: 'IRANSansXFaNum, sans-serif', fontWeight: 300, fontSize: '12px', lineHeight: '100%', letterSpacing: 0 };

  // Show loading spinner
  if (loading) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  // Show error message
  if (error) {
    return (
      <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Typography color="error">Error loading data: {error.message || "Please try again."}</Typography>
      </Box>
    );
  }

  // Render main table
  return (
    <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
      <TableContainer sx={{ width: 1034, overflow: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ borderBottom: 'none' }}>
              <TableCell sx={{ width: '40%', ...headerCellStyle }}>نام فایل</TableCell>
              <TableCell sx={{ width: '20%', ...headerCellStyle }}>تاریخ بارگذاری</TableCell>
              <TableCell sx={{ width: '10%', ...headerCellStyle }}>نوع فایل</TableCell>
              <TableCell sx={{ width: '10%', ...headerCellStyle }}>مدت زمان</TableCell>
              <TableCell sx={{ width: '20%', ...headerCellStyle }}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody sx={{ "& .MuiTableCell-root": { borderBottom: "none" } }}>
            {currentData.map((row) => {
              const fileInfo = getFileInfo(row.filename);
              return (
                <React.Fragment key={row.id}>
                  <TableRow
                    sx={{ cursor: "pointer", "&:hover": { backgroundColor: "rgba(0,0,0,0.04)" } }}
                    onClick={() => handleRowClick(row.id)}
                  >
                    <TableCell sx={{ width: '40%' }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Box sx={{ height: 24, width: 24, borderRadius: "50%", backgroundColor: fileInfo.backgroundcolor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Box component="img" src={fileInfo.icon} sx={{ height: 14, width: 14, filter: "brightness(0) invert(1)" }} />
                        </Box>
                        <Box sx={{ direction: "rtl", overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 'calc(100% - 30px)' }} title={row.filename}>
                          <Typography sx={bodyTextStyles}>{row.filename}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ width: '20%', ...bodyNumberStyles }}>{formatDate(row.processed)}</TableCell>
                    <TableCell sx={{ width: '10%' }}>
                      <Typography sx={{ ...bodyTextStyles, fontSize: "15px", color: "#666" }}>
                        {row.filename.split(".").pop()}.
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ width: '10%', ...bodyNumberStyles }}>
                      {row.duration.replace(/^0:/, '').replace(/\.000$/, '')}
                    </TableCell>
                    <TableCell sx={{ width: '20%' }}>
                      <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={(e) => handleCopyClick(e, row.url)}
                          sx={{
                            '&:hover img': {
                              filter:
                                'invert(55%) sepia(79%) saturate(428%) hue-rotate(125deg) brightness(95%) contrast(90%)',
                            },
                          }}
                        >
                          <Box component="img" src={copyIcon} sx={{ height: 18 }} />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={(e) => handleDownloadClick(e, row.url, row.filename)}
                          sx={{
                            '&:hover img': {
                              filter:
                                'invert(55%) sepia(79%) saturate(428%) hue-rotate(125deg) brightness(95%) contrast(90%)',
                            },
                          }}
                        >
                          <Box component="img" src={downloadIcon} sx={{ height: 18 }} />
                        </IconButton>
                        <IconButton size="small" onClick={handleWordClick} sx={{ '&:hover img': { filter: 'invert(55%) sepia(79%) saturate(428%) hue-rotate(125deg) brightness(95%) contrast(90%)' } }}>
                          <Box component="img" src={wordIcon} sx={{ height: 18 }} />
                        </IconButton>
                        <IconButton size="small" onClick={(e)=> handleDeleteClick(row.id, e)} sx={{ '&:hover': { backgroundColor: '#DC3545', '& img': { filter: 'brightness(0) invert(1)' } } }}>
                          <Box component="img" src={delIcon} sx={{ height: 18 }} />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={5} sx={{ p: 0 }}>
                      <Collapse in={expandedRowId === row.id} timeout="auto" unmountOnExit>
                        <Box sx={{ height: '400px', border: "2px solid", borderColor: fileInfo.backgroundcolor, borderRadius: 2, overflow: "hidden" }}>
                          <TranscriptTabs
                            segments={row.segments || []}
                            currentTime={0}
                            textIcon={TextIcon}
                            timeIcon={TimeIcon}
                            duration={row.duration}
                            audioUrl={row.url}
                          />
                        </Box>
                      </Collapse>
                    </TableCell>
                  </TableRow>
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mt: 3, gap: 1 }}>
          <IconButton onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} sx={{ width: 32, height: 32, '&:hover': { backgroundColor: 'rgba(7, 180, 155, 0.1)' }, '&.Mui-disabled': { opacity: 0.5 } }}>
            <Box component="img" src={rightArrowIcon} sx={{ height: 16, width: 16 }} />
          </IconButton>
          {generatePageNumbers().map((page, index) => (
            page === '...' ? (
              <Typography key={`ellipsis-${index}`} sx={{ mx: 1, color: '#666', fontFamily: 'IRANYekan, sans-serif', fontWeight: 300, fontSize: '14px' }}>...</Typography>
            ) : (
              <Box key={page} onClick={() => handlePageChange(page)} sx={{ width: 32, height: 32, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: '50%', cursor: 'pointer', fontFamily: 'IRANSansXFaNum, sans-serif', fontSize: '14px', fontWeight: currentPage === page ? 400 : 300, color: currentPage === page ? '#FFFFFF' : '#666', backgroundColor: currentPage === page ? '#07B49B' : 'transparent', '&:hover': { backgroundColor: currentPage === page ? '#07B49B' : 'rgba(7, 180, 155, 0.1)' } }}>
                {page}
              </Box>
            )
          ))}
          <IconButton onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} sx={{ width: 32, height: 32, '&:hover': { backgroundColor: 'rgba(7, 180, 155, 0.1)' }, '&.Mui-disabled': { opacity: 0.5 } }}>
            <Box component="img" src={leftArrowIcon} sx={{ height: 16, width: 16 }} />
          </IconButton>
        </Box>
      )}
    </Box>
  );
};

export default Archive;