import { Card, CardContent, Typography, Box } from "@mui/material";

const API_URL = import.meta.env.VITE_API_URL;

const TaskItem = ({ task }) => {
  const documents = task.documents || [];
  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "center" },
          gap: 2,
        }}
      >
        {/* Task Details */}
        <Box sx={{ flex: 1 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { md: "center" },
              gap: { xs: 0.5, md: 2 },
            }}
          >
            <Typography variant="h6">{task.title}</Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Status: {task.status}
            </Typography>
          </Box>
          <Typography variant="body2">{task.description}</Typography>
        </Box>

        {/* Document Thumbnails */}
        <Box
          sx={{
            display: "flex",
            gap: 1,
            maxWidth: 220,
            overflowX: documents.length > 2 ? "auto" : "visible",
            paddingBottom: documents.length > 2 ? "4px" : 0,
          }}
        >
          {documents.map((doc, i) => (
            <img
              key={i}
              src={`${API_URL}${doc.thumbnail_url}`|| doc.original_url}
              alt={`thumbnail-${i}`}
              width={100}
              style={{
                flexShrink: 0,
                borderRadius: "4px",
                border: "1px solid #ccc",
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default TaskItem;
