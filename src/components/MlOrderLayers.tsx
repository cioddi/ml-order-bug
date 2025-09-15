import { MlLayer } from "@mapcomponents/react-maplibre";

export interface MlOrderLayersProps {
  /**
   * Id of the target MapLibre instance in mapContext
   */
  mapId?: string;
  layerIds: string[];
  insertBeforeLayer?: string;
}

/**
 * Creates an invisible layer for each entry in props.layerIds with the id `order-{entry}` and a reliable order
 *
 */
const MlOrderLayers = (props: MlOrderLayersProps) => {
  return (
    <>
      {props?.layerIds
        ?.slice()
        .reverse()
        ?.map((layer, idx) => (
          <MlLayer
            layerId={layer}
            options={
              {
                display: "none",
              } as any
            }
            key={layer}
            {...(idx > 0
              ? {
                  insertBeforeLayer: props?.layerIds?.[idx - 1],
                }
              : { insertBeforeLayer: props.insertBeforeLayer })}
          />
        ))}
    </>
  );
};

MlOrderLayers.defaultProps = {
  mapId: undefined,
  insertBeforeLayer: undefined,
};
export default MlOrderLayers;
