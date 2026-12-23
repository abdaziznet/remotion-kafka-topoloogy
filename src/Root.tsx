import { Composition } from "remotion";
import { KafkaTopology } from "./KafkaTopology";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KafkaTopology"
      component={KafkaTopology}
      durationInFrames={180} // 6 detik pada 30fps
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
