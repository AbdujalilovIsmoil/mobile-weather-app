import AnimatedLoader from "react-native-animated-loader";

interface Props {
  visible: boolean;
}

const Loader = ({ visible = false }: Props) => {
  return (
    <AnimatedLoader
      speed={1}
      visible={visible}
      animationType="fade"
      overlayColor="rgba(255,255,255,1)"
      animationStyle={{ width: 150, height: 150 }}
      source={require("../../../assets/images/loading.json")}
    ></AnimatedLoader>
  );
};

export default Loader;
