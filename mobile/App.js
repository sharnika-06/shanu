import { StatusBar } from 'expo-status-bar';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 bg-gray-50">
      <StatusBar style="dark" />
      
      {/* Header section with glassmorphism-like feel */}
      <View className="pt-14 pb-4 px-6 bg-white shadow-sm flex-row justify-between items-center z-10 border-b border-gray-100">
        <View>
          <Text className="text-3xl font-extrabold text-gray-900 tracking-tight">MindCart</Text>
          <Text className="text-xs text-blue-600 font-medium tracking-widest uppercase mt-1">Smart Shopping</Text>
        </View>
        <TouchableOpacity className="bg-gray-100 p-3 rounded-full">
          {/* Mock Profile Icon */}
          <Text className="text-lg font-bold text-gray-700">👤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
        
        {/* Hero banner with premium feel */}
        <View className="bg-blue-600 rounded-3xl p-6 mb-8 shadow-xl">
          <Text className="text-white text-2xl font-bold mb-2 leading-8">Discover Curated{'\n'}Excellence.</Text>
          <Text className="text-blue-100 mb-6 font-medium text-sm">Experience shopping without the noise.</Text>
          <TouchableOpacity className="bg-white px-6 py-3 rounded-full self-start shadow-md">
            <Text className="text-blue-700 font-bold">Start Exploring</Text>
          </TouchableOpacity>
        </View>

        {/* Categories section */}
        <View className="flex-row justify-between items-end mb-4">
          <Text className="text-xl font-bold text-gray-800">Categories</Text>
          <Text className="text-blue-600 font-semibold text-sm">See All</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-8 overflow-visible">
          {['Electronics', 'Fashion', 'Home', 'Beauty'].map((cat, i) => (
            <TouchableOpacity key={i} className="mr-4 items-center">
              <View className="w-16 h-16 rounded-2xl bg-white shadow-sm mb-2 items-center justify-center border border-gray-100">
                <Text className="text-2xl">{i === 0 ? '💻' : i === 1 ? '👕' : i === 2 ? '🪴' : '✨'}</Text>
              </View>
              <Text className="text-xs font-semibold text-gray-600">{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recommended Products */}
        <Text className="text-xl font-bold text-gray-800 mb-4">Recommended for You</Text>
        
        <View className="flex-row flex-wrap justify-between pb-10">
          {[1, 2, 3, 4].map((item) => (
            <View key={item} className="w-[48%] bg-white rounded-3xl p-4 mb-4 shadow-sm border border-gray-50">
              <View className="h-32 bg-gray-100 rounded-2xl mb-3 items-center justify-center">
                <Text className="text-4xl">📸</Text>
              </View>
              <Text className="font-bold text-gray-800 mb-1" numberOfLines={1}>Premium Item {item}</Text>
              <Text className="text-gray-500 text-xs mb-2">Exclusive Edition</Text>
              <View className="flex-row justify-between items-center mt-auto">
                <Text className="font-bold text-blue-600 text-lg">$299</Text>
                <TouchableOpacity className="bg-black w-8 h-8 rounded-full items-center justify-center rounded-br-2xl">
                  <Text className="text-white font-bold">+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}
