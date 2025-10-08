import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
  IconButton,
  AppBar,
  Toolbar,
  Rating,
} from "@mui/material";
import {
  ArrowBack as ArrowLeftIcon,
  AccessTime as ClockIcon,
} from "@mui/icons-material";
import { ImageWithFallback } from "./Fallback/ImageWithFallback";

interface MenuScreenProps {
  onBack: () => void;
  onReserveClick: () => void;
}

const menuItems = [
  {
    id: 1,
    name: "Grilled Mediterranean Fish",
    description: "Fresh catch of the day with lemon, herbs, and olive oil",
    price: "$24.99",
    image:
      "https://images.unsplash.com/photo-1735233024751-37dd47c76591?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHNhbGFkJTIwZnJlc2glMjB2ZWdldGFibGVzfGVufDF8fHx8MTc1OTY1NTI4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    cookTime: "20 min",
    category: "Main Course",
  },
  {
    id: 2,
    name: "Traditional Greek Salad",
    description: "Fresh tomatoes, cucumbers, olives, feta cheese, and oregano",
    price: "$16.99",
    image:
      "https://images.unsplash.com/photo-1722032617357-7b09276b1a8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHNhbGFkJTIwZnJlc2glMjB2ZWdldGFibGVzfGVufDF8fHx8MTc1OTY1NTI4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    cookTime: "10 min",
    category: "Salads",
  },
  {
    id: 3,
    name: "Mediterranean Pasta",
    description: "Handmade pasta with sun-dried tomatoes, herbs, and parmesan",
    price: "$19.99",
    image:
      "https://images.unsplash.com/photo-1751890939642-52aa0d543bd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMG1lZGl0ZXJyYW5lYW4lMjBoZXJic3xlbnwxfHx8fDE3NTk2NTUyODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    cookTime: "15 min",
    category: "Pasta",
  },
  {
    id: 4,
    name: "Honey Baklava",
    description: "Traditional pastry with nuts, honey, and phyllo dough",
    price: "$8.99",
    image:
      "https://images.unsplash.com/photo-1665473052284-164335672208?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwYmFrbGF2YSUyMGhvbmV5fGVufDF8fHx8MTc1OTY1NTI4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    cookTime: "5 min",
    category: "Desserts",
  },
];

export function MenuScreen({ onBack, onReserveClick }: MenuScreenProps) {

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      {/* Header */}
      <AppBar
        position="static"
        elevation={1}
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <Toolbar sx={{ px: { xs: 2, sm: 3 } }}>
          <IconButton
            edge="start"
            onClick={onBack}
            sx={{ mr: 2, color: "secondary.main" }}
          >
            <ArrowLeftIcon />
          </IconButton>

          <Typography
            variant="h5"
            component="div"
            sx={{
              flexGrow: 1,
              color: "secondary.main",
              fontWeight: 600,
              fontSize: { xs: "1.25rem", sm: "1.5rem" },
            }}
          >
            Our Menu
          </Typography>

          <Button
            variant="contained"
            color="primary"
            size="medium"
            onClick={onReserveClick}
            sx={{
              borderRadius: 2,
              px: { xs: 2, sm: 3 },
            }}
          >
            Reserve Table
          </Button>
        </Toolbar>
      </AppBar>

      {/* Menu Items */}
      <Box sx={{ px: { xs: 3, sm: 4 }, py: { xs: 3, sm: 4 } }}>
        <Stack spacing={2}>
          {menuItems.map((item) => (
            <Card key={item.id} sx={{ overflow: "hidden" }}>
              <CardContent sx={{ p: 0 }}>
                <Stack direction="row">
                  {/* Image */}
                  <Box
                    sx={{
                      width: { xs: 100, sm: 120 },
                      height: { xs: 100, sm: 120 },
                      flexShrink: 0,
                    }}
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>

                  {/* Content */}
                  <Box sx={{ flex: 1, p: 2 }}>
                    <Stack spacing={1}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        spacing={2}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              mb: 0.5,
                              fontSize: { xs: "1rem", sm: "1.125rem" },
                            }}
                          >
                            {item.name}
                          </Typography>
                          <Chip
                            label={item.category}
                            size="small"
                            sx={{
                              bgcolor: "rgba(244, 206, 20, 0.2)",
                              color: "secondary.main",
                              fontSize: "0.75rem",
                              mb: 1,
                            }}
                          />
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            color: "secondary.main",
                            fontWeight: "bold",
                            fontSize: { xs: "1rem", sm: "1.125rem" },
                          }}
                        >
                          {item.price}
                        </Typography>
                      </Stack>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          lineHeight: 1.5,
                          fontSize: { xs: "0.875rem", sm: "0.875rem" },
                        }}
                      >
                        {item.description}
                      </Typography>

                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.5}
                          >
                            <Rating
                              value={item.rating}
                              precision={0.1}
                              size="small"
                              readOnly
                            />
                            <Typography variant="body2" color="text.secondary">
                              {item.rating}
                            </Typography>
                          </Stack>

                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.5}
                          >
                            <ClockIcon
                              sx={{ fontSize: 16, color: "secondary.main" }}
                            />
                            <Typography variant="body2" color="text.secondary">
                              {item.cookTime}
                            </Typography>
                          </Stack>
                        </Stack>

                        <Button
                          variant="contained"
                          color="secondary"
                          size="small"
                          sx={{
                            borderRadius: 2,
                            px: 2,
                            fontSize: "0.75rem",
                          }}
                        >
                          Add to Order
                        </Button>
                      </Stack>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      {/* Bottom CTA */}
      <Box
        sx={{
          p: { xs: 3, sm: 4 },
          bgcolor: "background.paper",
          borderTop: 1,
          borderColor: "divider",
          position: "sticky",
          bottom: 0,
        }}
      >
        <Button
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          onClick={onReserveClick}
          sx={{
            height: { xs: 48, sm: 56 },
            borderRadius: 3,
            fontSize: { xs: "1rem", sm: "1.125rem" },
          }}
        >
          Reserve Your Table Now
        </Button>
      </Box>
    </Box>
  );
}
