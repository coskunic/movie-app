import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { useAddMovieMutation } from '../store/moviesApi';
import { useRouter } from 'expo-router';

export default function AddMovieScreen() {
  const [addMovie, { isLoading }] = useAddMovieMutation();
  const router = useRouter();

  const [form, setForm] = useState({
    title: '',
    year: '',
    genre: '',
    rating: '',
    duration: '',
    description: '',
    image: '',
  });

  const handleSubmit = async () => {
    if (!form.title || !form.year || !form.genre || !form.rating || !form.duration) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      await addMovie({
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
      Alert.alert('Error', 'Failed to add movie');
    }
  };

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="p-4">
        <Text className="mb-6 text-2xl font-bold">Add New Movie</Text>

        <Text className="mb-2 text-gray-700">Title *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.title}
          onChangeText={(text) => setForm({ ...form, title: text })}
          placeholder="Enter movie title"
        />

        <Text className="mb-2 text-gray-700">Year *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.year}
          onChangeText={(text) => setForm({ ...form, year: text })}
          placeholder="Enter year"
          keyboardType="numeric"
        />

        <Text className="mb-2 text-gray-700">Genre *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.genre}
          onChangeText={(text) => setForm({ ...form, genre: text })}
          placeholder="Enter genre"
        />

        <Text className="mb-2 text-gray-700">Rating (0-10) *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.rating}
          onChangeText={(text) => setForm({ ...form, rating: text })}
          placeholder="Enter rating"
          keyboardType="decimal-pad"
        />

        <Text className="mb-2 text-gray-700">Duration (minutes) *</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.duration}
          onChangeText={(text) => setForm({ ...form, duration: text })}
          placeholder="Enter duration"
          keyboardType="numeric"
        />

        <Text className="mb-2 text-gray-700">Description</Text>
        <TextInput
          className="mb-4 rounded bg-white p-3"
          value={form.description}
          onChangeText={(text) => setForm({ ...form, description: text })}
          placeholder="Enter description"
          multiline
          numberOfLines={4}
        />

        <Text className="mb-2 text-gray-700">Image URL (optional)</Text>
        <TextInput
          className="mb-6 rounded bg-white p-3"
          value={form.image}
          onChangeText={(text) => setForm({ ...form, image: text })}
          placeholder="Enter image URL"
        />

        <TouchableOpacity
          className="rounded bg-green-500 py-4"
          onPress={handleSubmit}
          disabled={isLoading}>
          <Text className="text-center text-lg font-bold text-white">
            {isLoading ? 'Adding...' : 'Add Movie'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="mt-3 rounded bg-gray-500 py-4" onPress={() => router.back()}>
          <Text className="text-center text-lg font-bold text-white">Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
