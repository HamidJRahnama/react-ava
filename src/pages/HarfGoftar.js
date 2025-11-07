import React, { useState } from 'react';
import { Container, Typography, Box, IconButton } from '@mui/material';

import micIcon from '../assets/images/mic-Icon.svg';
import uploadIcon from '../assets/images/upload-Icon.svg';
import chainIcon from '../assets/images/chain-Icon.svg';
import downloadIcon from '../assets/images/download-Icon.svg';
import copyIcon from '../assets/images/copy-Icon.png';
import refreshIcon from '../assets/images/refresh-Icon.svg';

import VoiceRecordContent from '../components/harfgoftar/VoiceRecordContent';
import UploadFileContent from '../components/harfgoftar/UploadFileContent';
import LinkContent from '../components/harfgoftar/LinkContent';

const HarfGoftar = () => {
  const [activeTab, setActiveTab] = useState(0);

  // Configuration for the navigation tabs.
  const tabsData = [
    { name: 'ضبط صدا', icon: micIcon, color: '#00BA9F' },
    { name: 'بارگذاری فایل', icon: uploadIcon, color: '#118AD3' },
    { name: 'لینک', icon: chainIcon, color: '#FF1654' },
  ];

  // Handles file download by fetching from a backend API and triggering a browser download.
  // NOTE: This is a placeholder implementation.
  const handleDownload = async () => {
    try {
      const response = await fetch('/api/download', { method: 'GET' });
      if (!response.ok) throw new Error('Download failed');
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'transcript.txt';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading file:', error);
      // TODO: Replace with user-facing error handling (e.g., a toast notification).
    }
  };

  // Handles sharing a file by requesting a share link from the backend.
  // NOTE: This is a placeholder implementation.
  const handleShare = async () => {
    try {
      // TODO: Replace 'your-file-id' with the actual file ID.
      const response = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileId: 'your-file-id' }),
      });
      if (!response.ok) throw new Error('Share failed');
      
      const data = await response.json();
      console.log('Share link:', data.shareLink);
      // TODO: Implement logic to copy the link to the user's clipboard.
    } catch (error) {
      console.error('Error sharing file:', error);
      // TODO: Replace with user-facing error handling.
    }
  };

  // Handles deleting a file by sending a request to the backend.
  // NOTE: This is a placeholder implementation.
  const handleDelete = async () => {
    try {
      // TODO: Replace 'your-file-id' with the actual file ID.
      const response = await fetch('/api/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileId: 'your-file-id' }),
      });
      if (!response.ok) throw new Error('Delete failed');
      
      console.log('File deleted successfully');
      // TODO: Implement UI feedback or redirect after deletion.
    } catch (error) {
      console.error('Error deleting file:', error);
      // TODO: Replace with user-facing error handling.
    }
  };

  // Renders the action buttons (download, share, restart) specific to the 'Upload File' tab.
  const renderUploadFileExtraActions = () => (
    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
      <IconButton
        onClick={handleDownload}
        sx={{ color: '#8F8F8F', '&:hover': { backgroundColor: 'rgba(143, 143, 143, 0.1)' } }}
        title="Download"
      >
        <Box component="img" src={downloadIcon} alt="Download" sx={{ width: 16, height: 16, objectFit: 'contain' }} />
      </IconButton>

      <IconButton
        onClick={handleShare}
        sx={{ color: '#8F8F8F', '&:hover': { backgroundColor: 'rgba(143, 143, 143, 0.1)' } }}
        title="Share"
      >
        <Box component="img" src={copyIcon} alt="Copy Link" sx={{ width: 16, height: 16 }} />
      </IconButton>

      <Box
        onClick={handleDelete}
        sx={{
          display: 'flex', alignItems: 'center', gap: '6px', px: 2, py: 1, borderRadius: '20px',
          backgroundColor: '#118AD3', color: '#FFFFFF', cursor: 'pointer',
          transition: 'background-color 0.2s ease', '&:hover': { backgroundColor: '#0d6fa3' },
        }}
        title="Restart"
      >
        <Box component="img" src={refreshIcon} alt="Restart" sx={{ width: 16, height: 16, filter: 'brightness(0) invert(1)' }} />
        <Typography sx={{ fontFamily: 'IRANYekan, sans-serif', fontWeight: 400, fontSize: '14px', lineHeight: '100%' }}>
          شروع دوباره
        </Typography>
      </Box>
    </Box>
  );

  // Renders the content of the currently active tab.
  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 0:
        return <VoiceRecordContent tabdata={tabsData[activeTab]} />;
      case 1:
        return <UploadFileContent tabdata={tabsData[activeTab]} extraAction={renderUploadFileExtraActions()} containerHeight={400} />;
      case 2:
        return <LinkContent tabdata={tabsData[activeTab]} />;
      default:
        return null; // Fallback for any unhandled tab index.
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', mt: 8, mb: 4 }}>
        <Typography component="h1" sx={{ fontFamily: 'IRANYekan, sans-serif', fontWeight: 700, fontSize: '28px', color: '#00BA9F' }}>
          تبدیل گفتار به متن
        </Typography>
        <Typography component="p" sx={{ fontFamily: 'IRANYekan, sans-serif', fontWeight: 400, fontSize: '16px', color: '#969696' }}>
          آوا با استفاده از هزاران ساعت گفتار با صدای افراد مختلف،
          زبان فارسی را یاد گرفته است و می‌تواند متن صحبت‌ها را بنویسد.
        </Typography>
      </Box>

      <Box sx={{ width: '653px', height: "477px", mx: 'auto' }}>
        {/* Renders the custom tab headers. */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
          {tabsData.map((tab, index) => (
            <Box
              key={index}
              onClick={() => setActiveTab(index)}
              sx={{
                display: 'flex', alignItems: 'center', gap: '8px', px: 2, py: 1,
                borderRadius: '8px 8px 0 0', cursor: 'pointer', transition: 'all 0.2s ease-in-out',
                // Dynamic styling: background, text color, and border change based on the active state.
                backgroundColor: activeTab === index ? tab.color : 'transparent',
                color: activeTab === index ? '#FFFFFF' : '#969696',
                border: activeTab === index ? `2px solid ${tab.color}` : '2px solid transparent',
                borderBottom: activeTab === index ? 'none' : '2px solid transparent',
              }}
            >
              <Box
                component="img"
                src={tab.icon}
                alt={tab.name}
                sx={{
                  height: '20px',
                  filter: activeTab === index
                    ? 'brightness(0) saturate(100%) invert(100%)' // White for active
                    : 'brightness(0) saturate(100%) invert(49%)', // Gray for inactive
                }}
              />
              <Typography
                sx={{
                  color: 'inherit', fontFamily: 'IRANYekan, sans-serif',
                  fontWeight: activeTab === index ? 400 : 300, // Corrected from 'light' to 300
                  fontSize: '14px', lineHeight: '100%', letterSpacing: 0,
                }}
              >
                {tab.name}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Content container with dynamic border color and radius to match the active tab. */}
        <Box
          sx={{
            width: '100%', borderTop: 'none', marginTop: '-2px',
            border: `2px solid ${tabsData[activeTab].color}`,
            borderRadius: activeTab === 0 ? '0 12px 12px 12px' : '12px', // Special radius for the first tab
            height: '400px', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',
            backgroundColor: '#ffffff', transition: 'border-color 0.3s ease-in-out, border-radius 0.3s ease-in-out',
          }}
        >
          {renderActiveTabContent()}
        </Box>
      </Box>
    </Container>
  );
};

export default HarfGoftar;