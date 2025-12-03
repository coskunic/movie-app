import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useGetMoviesQuery, useDeleteMovieMutation } from '../store/moviesApi';
import { useRouter } from 'expo-router';

export default function MovieListScreen() {
  const { data: movies, isLoading, error } = useGetMoviesQuery();
  const [deleteMovie] = useDeleteMovieMutation();
  const router = useRouter();

  const handleDelete = (id: number) => {
    Alert.alert('Delete Movie', 'Are you sure you want to delete this movie?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteMovie(id),
      },
    ]);
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <Text className="text-lg">Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <Text className="text-lg text-red-600">Error loading movies</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id!.toString()}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View className="mb-4 rounded-lg bg-white p-4 shadow">
            <Text className="mb-2 text-xl font-bold">{item.title}</Text>
            <Text className="mb-1 text-gray-600">Year: {item.year}</Text>
            <Text className="mb-1 text-gray-600">Genre: {item.genre}</Text>
            <Text className="mb-1 text-gray-600">Rating: {item.rating}/10</Text>
            <Text className="mb-1 text-gray-600">Duration: {item.duration} min</Text>
            <Text className="mb-3 text-gray-700">{item.description}</Text>

            <View className="flex-row gap-2">
              <TouchableOpacity
                className="flex-1 rounded bg-blue-500 py-2"
                onPress={() => router.push(`/edit/${item.id}`)}>
                <Text className="text-center font-semibold text-white">Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                className="flex-1 rounded bg-red-500 py-2"
                onPress={() => handleDelete(item.id!)}>
                <Text className="text-center font-semibold text-white">Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        className="absolute bottom-6 right-6 h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-lg"
        onPress={() => router.push('/add')}>
        <Text className="text-3xl font-bold text-white">+</Text>
      </TouchableOpacity>
    </View>
  );
}
