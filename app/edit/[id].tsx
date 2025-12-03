import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { useGetMoviesQuery, useUpdateMovieMutation } from '../../store/moviesApi';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function EditMovieScreen() {
  const { id } = useLocalSearchParams();
  const { data: movies } = useGetMoviesQuery();
  const [updateMovie, { isLoading }] = useUpdateMovieMutation();
  const router = useRouter();

  const movie = movies?.find((m) => m.id === parseInt(id as string));

  const [form, setForm] = useState({
    title: '',
    year: '',
    genre: '',
    rating: '',
    duration: '',
    description: '',
    image: '',
  });

  useEffect(() => {
    if (movie) {
      setForm({
        title: movie.title,
        year: movie.year.toString(),
        genre: movie.genre,
        rating: movie.rating.toString(),
        duration: movie.duration.toString(),
        description: movie.description,
        image: movie.image || '',
      });
    }
  }, [movie]);

  const handleSubmit = async () => {
    if (!form.title || !form.year || !form.genre || !form.rating || !form.duration) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      await updateMovie({
        id: parseInt(id as string),
        title: form.title,
        year: parseInt(form.year),
        genre: form.genre,
        rating: parseFloat(form.rating),
        duration: parseInt(form.duration),
        description: form.description,
        image: form.image,
      }).unwrap();
      router.back();
    } catch (error) {
      Alert.alert('Error', 'Failed to update movie');
    }
  };

  if (!movie) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-100">
        <Text className="text-lg">Movie not found</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="p-4">
        <Text className="mb-6 text-2xl font-bold">Edit Movie</Text>

        <Text className="mb-2 text-gray-700">Title *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.title}
          onChangeText={(text) => setForm({ ...form, title: text })}
        />

        <Text className="mb-2 text-gray-700">Year *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.year}
          onChangeText={(text) => setForm({ ...form, year: text })}
          keyboardType="numeric"
        />

        <Text className="mb-2 text-gray-700">Genre *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.genre}
          onChangeText={(text) => setForm({ ...form, genre: text })}
        />

        <Text className="mb-2 text-gray-700">Rating (0-10) *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.rating}
          onChangeText={(text) => setForm({ ...form, rating: text })}
          keyboardType="decimal-pad"
        />

        <Text className="mb-2 text-gray-700">Duration (minutes) *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.duration}
          onChangeText={(text) => setForm({ ...form, duration: text })}
          keyboardType="numeric"
        />

        <Text className="mb-2 text-gray-700">Description</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.description}
          onChangeText={(text) => setForm({ ...form, description: text })}
          multiline
          numberOfLines={4}
        />

        <Text className="mb-2 text-gray-700">Image URL (optional)</Text>
        <TextInput
          className="mb-6 rounded bg-white p-3"
          value={form.image}
          onChangeText={(text) => setForm({ ...form, image: text })}
        />

        <TouchableOpacity
          className="rounded bg-blue-500 py-4"
          onPress={handleSubmit}
          disabled={isLoading}>
          <Text className="text-center text-lg font-bold text-white">
            {isLoading ? 'Updating...' : 'Update Movie'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="mt-3 rounded bg-gray-500 py-4" onPress={() => router.back()}>
          <Text className="text-center text-lg font-bold text-white">Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
