import { View, Text, ScrollView } from "react-native";
import styles from "./css/style";
import HeaderImage from "./components/HeaderImage";
import CourseCard from "./components/CourseCard";
import ButtonArea from "./components/ButtonArea";

export default function DashBoard() {
  return (
    <ScrollView contentContainerStyle={styles.dashboardContainer}>
      <HeaderImage />

      <Text style={styles.titulo}>
        Cursos em Destaque
      </Text>

      <CourseCard
        title="JAVA"
        describe="Desenvolvimento Back-end"
        likes={42}
        fires={67}

        image={require("../assets/javajpg.jpg")}
      />

      <CourseCard
        title="HTML"
        describe="Desenvolvimento Front-end"
        likes={17}
        fires={14}
        image={require("../assets/html.png")}
      />

      <CourseCard
        title="Python"
        describe="Python para iniciantes"
        likes={67}
        fires={42}
        image={require("../assets/Python.png")}
      />
      <ButtonArea text="Sair" href="/login" />
    </ScrollView>
  );
}