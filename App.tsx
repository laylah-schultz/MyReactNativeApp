import { StyleSheet, Text, TextInput, View, ScrollView, SafeAreaView, Image } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "pink" }}>
      <View style={styles.container}>
        <ScrollView style={{ flex: 1 }}>
          <Text style={styles.title}>Laylah</Text>
          <Text style={styles.subTitle}>Favourite Movie: Elemental</Text>

          <Image source={require("./assets/movie-poster.jpg")} 
          resizeMode="contain" 
          style={{width:200, height:300, marginTop:20, alignSelf:"center"}}
          /> 

          <Text style={styles.heading}>Favourite Director</Text>

          <Text style={styles.subTitle}>Christopher Nolan</Text>

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />
          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />

          <TextInput
            style={styles.textinputstyle}
            placeholder="When was your movie released?"
            placeholderTextColor="white"
          />

          <Image source={{ uri: "https://th.bing.com/th/id/OIP.evLZiEzVcsygTS1f7edz4gHaK3?w=119&h=180&c=7&r=0&o=7&pid=1.7&rm=3"}}
          resizeMode="contain" 
          style={{width:200, height:300, marginTop:20, alignSelf:"center"}}
          /> 
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "pink",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 64,
    color: "black",
    fontStyle: "italic",
    fontWeight: "bold",
    marginTop: 20,
  },
  subTitle: {
    fontSize: 30,
    color: "white",
    fontWeight: "bold",
    marginTop: 10,
  },
  heading: {
    fontSize: 48,
    fontStyle: "normal",
    color: "black",
    fontWeight: "800",
    marginTop: 30,
    marginBottom: 30,
  },
  textinputstyle: {
    height: 50,
    fontSize: 24,
    borderWidth: 3,
    borderColor: "white",
    color: "white",
    paddingHorizontal: 10,
    marginTop: 30,
    marginBottom: 10,
    width: "100%",
    borderRadius: 8,
  },
});