import { View, Text, Pressable, Image,} from "react-native";
import { useState } from "react";
import styles from "../css/style";

type propsCourseCard = {
    title: string;
    describe: string;
    likes: number;
    fires: number;
    image: any;
}

export default function CourseCard({ title, describe, likes, fires, image }: propsCourseCard) {

    const [count, setCount] = useState(likes);
    const [fireCount, setFireCount] = useState(fires);

    function handleLike() {
        setCount(count + 1)
    }

    function handleFire() {
        setFireCount(fireCount + 1)
    }

    return (
        <View style={styles.card}>
            <Text style={styles.cardTitle}>{title}</Text>

            <Image source={image} style={styles.cardImage} />

            <Text style={styles.cardDescribe}>
                {describe}
            </Text>

            <Pressable style={styles.likeButton} onPress={handleLike}>
                <Text style={styles.likeText}>
                    ❤️ {count}
                </Text>
            </Pressable>

            <Pressable style={styles.likeButton} onPress={handleFire}>
                <Text style={styles.likeText}>
                    🔥 {fireCount}
                </Text>
            </Pressable>
        </View>
    );

}