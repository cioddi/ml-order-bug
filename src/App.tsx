import { useState } from "react";
import "./App.css";
import {
  MapLibreMap,
  MlOrderLayers,
  MlVectorTileLayer,
  Sidebar,
} from "@mapcomponents/react-maplibre";
import { Button } from "@mui/material";

function App() {
  const [showVtLayer, setShowVtLayer] = useState(false);
  const [showOrderLayers, setShowOrderLayers] = useState(false);
  return (
    <>
      <Sidebar open={true}>

        <h1>Vector Tile Layer Example</h1>
        <Button
          variant={showVtLayer ? "contained" : "outlined"}
          onClick={() => setShowVtLayer(val => !val)}
          sx={{ mb: 1, display: 'block' }}
        >
          {showVtLayer ? 'Hide' : 'Show'} Vector Tile Layer
        </Button>
        <Button
          variant={showOrderLayers ? "contained" : "outlined"}
          onClick={() => setShowOrderLayers(val => !val)}
          sx={{ display: 'block' }}
        >
          {showOrderLayers ? 'Hide' : 'Show'} Order Layers
        </Button>
      </Sidebar>
      <MapLibreMap
        options={{
          style: "https://wms.wheregroup.com/tileserver/style/osm-bright.json",
          zoom: 4,
        }}
        style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }}
      />
     {showOrderLayers && <MlOrderLayers layerIds={["first", "second", "third"]} />}
      {showVtLayer && <MlVectorTileLayer
        insertBeforeLayer="second"
        layers={[
          {
            id: "water-vector-tile",
            type: "fill",
            source: "openmaptiles",
            "source-layer": "water",
            layout: {},
            paint: { "fill-color": "#0905f5", "fill-opacity": 0.5 },
            maxzoom: 20,
          },
          {
            id: "buildings",
            type: "fill",
            source: "openmaptiles",
            "source-layer": "building",
            layout: {},
            paint: { "fill-color": "#717875" },
            maxzoom: 20,
          },
        ]}
      />}
    </>
  );
}

export default App;
