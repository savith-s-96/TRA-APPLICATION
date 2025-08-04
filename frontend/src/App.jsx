import TaskForm from "./ui/TaskForm";
import TaskList from "./ui/TaskList";
import { Container, Typography, Grid } from "@mui/material";

function App() {
  return (
    <>
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          width: "100%",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          scrollBehavior: "smooth",
          "&::-webkit-scrollbar": { display: "none" },
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        {/* ✅ Fixed Header */}
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: "bold",
            color: "#333",
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            backgroundColor: "#fff",
            zIndex: 20,
            py: 2,
            borderBottom: "1px solid #ddd",
          }}
        >
          Task Management
        </Typography>

        <Grid
          container
          spacing={2}
          sx={{
            flex: 1,
            flexDirection: { xs: "column", md: "row" },
            position: "relative",
            mt: { xs: "70px", md: "80px" },
          }}
        >
          {/* ✅ Left Grid - TaskForm */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              width: { xs: "100%", md: "50%" },
              height: { xs: "auto", md: "80vh" },
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              "@media (min-width:768px)": {
                position: "fixed",
                top: "90px",
                left: "0",
                borderRight: "1px solid #ddd",
                borderRadius: 2,
                boxShadow: 3,
                p: 3,
                ml: "20px",
                backgroundColor: "#fff",
              },
            }}
          >
            <TaskForm />
          </Grid>

          {/* ✅ Right Grid - TaskList */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              width: { xs: "100%", md: "45%" },
              overflowY: "auto",
              maxHeight: { xs: "auto", md: "80vh" },
              scrollBehavior: "smooth",
              "&::-webkit-scrollbar": { display: "none" },
              msOverflowStyle: "none",
              scrollbarWidth: "none",
              "@media (min-width:768px)": {
                position: "absolute",
                top: "0px",
                left: "55%",
                backgroundColor: "#fff",
                paddingLeft: "16px",
                pr: "20px",
              },
            }}
          >
            <TaskList />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

export default App;
