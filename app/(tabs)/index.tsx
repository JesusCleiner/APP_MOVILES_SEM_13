import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {

  const [location, setLocation] = useState<any>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permiso de ubicación denegado");
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);
  };

  if (showCamera) {
    return (
      <CameraView style={{ flex: 1 }} facing="back">
        <View style={styles.cameraButton}>
          <Button title="Cerrar cámara" onPress={() => setShowCamera(false)} />
        </View>
      </CameraView>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>APP CAMARA + GPS</Text>

      <Button
        title="Abrir Cámara"
        onPress={async () => {
          const res = await requestPermission();
          if (res.granted) setShowCamera(true);
        }}
      />

      <View style={{ height: 20 }} />

      <Button title="Obtener Ubicación GPS" onPress={getLocation} />

      {location && (
        <View style={styles.locationBox}>
          <Text>Latitud: {location.latitude}</Text>
          <Text>Longitud: {location.longitude}</Text>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    marginBottom: 30,
  },

  cameraButton: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
  },

  locationBox: {
    marginTop: 20,
  },
});
