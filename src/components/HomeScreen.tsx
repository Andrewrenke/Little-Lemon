import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Avatar,
  Grid,
  Rating,
  Stack,
} from "@mui/material";
import {
  Restaurant as ChefHatIcon,
  LocationOn as MapPinIcon,
  AccessTime as ClockIcon,
  Restaurant as UtensilsIcon,
} from "@mui/icons-material";
import { ImageWithFallback } from "./Fallback/ImageWithFallback";

interface HomeScreenProps {
  onReserveClick: () => void;
  onMenuClick: () => void;
}

const featuredItems = [
  {
    id: 1,
    name: "Grilled Mediterranean Fish",
    price: "$24.99",
    image:
      "https://images.unsplash.com/photo-1735233024751-37dd47c76591?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHNhbGFkJTIwZnJlc2glMjB2ZWdldGFibGVzfGVufDF8fHx8MTc1OTY1NTI4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Traditional Greek Salad",
    price: "$16.99",
    image:
      "https://images.unsplash.com/photo-1722032617357-7b09276b1a8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlayUyMHNhbGFkJTIwZnJlc2glMjB2ZWdldGFibGVzfGVufDF8fHx8MTc1OTY1NTI4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
  },
];

export function HomeScreen({ onReserveClick, onMenuClick }: HomeScreenProps) {

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Header */}
      <Box
        sx={{
          bgcolor: "secondary.main",
          px: { xs: 3, sm: 4 },
          py: { xs: 4, sm: 5 },
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
        }}
      >
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
            <Avatar sx={{ bgcolor: "primary.main", width: 48, height: 48 }}>
              <ChefHatIcon sx={{ color: "secondary.main" }} />
            </Avatar>
            <Box>
              <Typography
                variant="h4"
                sx={{ color: "white", fontWeight: "bold" }}
              >
                Little Lemon
              </Typography>
              <Typography variant="body2" sx={{ color: "primary.main" }}>
                Mediterranean Restaurant
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" sx={{ color: "white", mb: 1 }}>
            Welcome!
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "rgba(255,255,255,0.8)", mb: 3, lineHeight: 1.6 }}
          >
            Experience authentic Mediterranean flavors in a warm, welcoming
            atmosphere.
          </Typography>

          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <MapPinIcon
                sx={{ color: "rgba(255,255,255,0.7)", fontSize: 16 }}
              />
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.7)" }}
              >
                123 Mediterranean Ave, Chicago
              </Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1}>
              <ClockIcon
                sx={{ color: "rgba(255,255,255,0.7)", fontSize: 16 }}
              />
              <Typography
                variant="body2"
                sx={{ color: "rgba(255,255,255,0.7)" }}
              >
                Open: 11:00 AM - 10:00 PM
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* Action Buttons */}
        <Grid container spacing={2}>
          <Grid size={6}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              onClick={onReserveClick}
              sx={{
                height: { xs: 48, sm: 56 },
                borderRadius: 3,
                fontSize: { xs: "0.9rem", sm: "1rem" },
              }}
            >
              Reserve Table
            </Button>
          </Grid>
          <Grid size={6}>
            <Button
              variant="outlined"
              fullWidth
              size="large"
              onClick={onMenuClick}
              sx={{
                height: { xs: 48, sm: 56 },
                borderRadius: 3,
                borderColor: "primary.main",
                color: "primary.main",
                fontSize: { xs: "0.9rem", sm: "1rem" },
                "&:hover": {
                  bgcolor: "primary.main",
                  color: "text.primary",
                },
              }}
            >
              View Menu
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Featured Items */}
      <Box sx={{ px: { xs: 3, sm: 4 }, py: { xs: 4, sm: 5 } }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 3 }}
        >
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            Featured Dishes
          </Typography>
          <Button
            variant="text"
            onClick={onMenuClick}
            sx={{ color: "secondary.main", p: 0, minWidth: "auto" }}
          >
            View All
          </Button>
        </Stack>

        <Stack spacing={2}>
          {featuredItems.map((item) => (
            <Card key={item.id} sx={{ overflow: "hidden" }}>
              <CardContent sx={{ p: 0 }}>
                <Stack direction="row">
                  <Box
                    sx={{
                      width: { xs: 80, sm: 100 },
                      height: { xs: 80, sm: 100 },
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
                  <Box sx={{ flex: 1, p: 2 }}>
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
                            mb: 1,
                            fontSize: { xs: "1rem", sm: "1.125rem" },
                          }}
                        >
                          {item.name}
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={1}>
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
                      </Box>
                      <Box sx={{ textAlign: "right" }}>
                        <Typography
                          variant="h6"
                          sx={{ color: "secondary.main", mb: 1 }}
                        >
                          {item.price}
                        </Typography>
                        <Button
                          variant="outlined"
                          size="small"
                          sx={{
                            borderColor: "secondary.main",
                            color: "secondary.main",
                            fontSize: "0.75rem",
                            px: 2,
                          }}
                        >
                          Order
                        </Button>
                      </Box>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Box>

      {/* Restaurant Info */}
      <Box sx={{ px: { xs: 3, sm: 4 }, pb: { xs: 4, sm: 5 } }}>
        <Card sx={{ bgcolor: "rgba(244, 206, 20, 0.1)" }}>
          <CardContent sx={{ p: 3 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={2}
              sx={{ mb: 3 }}
            >
              <UtensilsIcon sx={{ color: "secondary.main" }} />
              <Typography variant="h6">Why Choose Little Lemon?</Typography>
            </Stack>

            <Grid container spacing={3}>
              <Grid size={6}>
                <Box sx={{ textAlign: "center" }}>
                  <Chip
                    label="Fresh"
                    color="secondary"
                    sx={{ mb: 1, fontWeight: 500 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Daily sourced ingredients
                  </Typography>
                </Box>
              </Grid>
              <Grid size={6}>
                <Box sx={{ textAlign: "center" }}>
                  <Chip
                    label="Authentic"
                    color="secondary"
                    sx={{ mb: 1, fontWeight: 500 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    Traditional recipes
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Box>

      {/* Quick Reserve CTA */}
      <Box sx={{ px: { xs: 3, sm: 4 }, pb: { xs: 4, sm: 5 } }}>
        <Button
          variant="contained"
          color="secondary"
          fullWidth
          size="large"
          onClick={onReserveClick}
          startIcon={<ChefHatIcon />}
          sx={{
            height: { xs: 56, sm: 64 },
            borderRadius: 3,
            fontSize: { xs: "1rem", sm: "1.125rem" },
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              transform: "scale(1.02)",
              boxShadow: 8,
            },
          }}
        >
          Reserve Your Table Tonight
        </Button>
      </Box>
    </Box>
  );
}
