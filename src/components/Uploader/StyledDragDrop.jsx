import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { UppyContextProvider, useDropzone } from '@uppy/react';
import { alpha } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import { FileUp } from 'lucide-react';

// Uppy 5 dropped the React DragDrop wrapper in favour of the headless
// useDropzone hook, so the drop area is drawn here with MUI
const Dropzone = ({ height }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const { getRootProps, getInputProps } = useDropzone({
    onDragEnter: () => setIsDragOver(true),
    onDragOver: () => setIsDragOver(true),
    onDragLeave: () => setIsDragOver(false),
    onDrop: () => setIsDragOver(false),
  });

  return (
    <Box data-uppy-element="dropzone" role="presentation">
      <input {...getInputProps()} tabIndex={-1} name="uppy-dropzone-file-input" style={{ display: 'none' }} />
      <Box
        {...getRootProps()}
        tabIndex={0}
        role="button"
        aria-label="Browse or drop a file here"
        sx={(theme) => ({
          height,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem 1rem',
          cursor: 'pointer',
          border: `2px dashed ${isDragOver ? theme.palette.primary.main : theme.palette.divider}`,
          borderRadius: '8px',
          backgroundColor: isDragOver ? alpha(theme.palette.primary.main, 0.05) : 'transparent',
          transition: 'border-color 0.2s, background-color 0.2s',
          '&:focus-visible': {
            outline: `2px solid ${theme.palette.primary.main}`,
            outlineOffset: 2,
          },
        })}
      >
        <Box component={FileUp} sx={{ width: '1.5rem', height: '1.5rem', m: 1, color: 'primary.main' }} />
        <Typography sx={{ fontSize: '1rem', fontWeight: 500, lineHeight: 1.5, textAlign: 'center' }}>
          <Box component="span" sx={{ color: 'primary.main', textDecoration: 'underline', fontWeight: 400 }}>
            Browse
          </Box>{' '}
          or drop here
        </Typography>
      </Box>
    </Box>
  );
};

Dropzone.propTypes = {
  height: PropTypes.string,
};

export const StyledDragDrop = ({ uppy, height = '120px' }) => (
  <UppyContextProvider uppy={uppy}>
    <Dropzone height={height} />
  </UppyContextProvider>
);

StyledDragDrop.propTypes = {
  uppy: PropTypes.object.isRequired,
  height: PropTypes.string,
};
