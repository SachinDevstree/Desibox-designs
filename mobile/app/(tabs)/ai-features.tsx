import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/theme';
import { cuisineTypes, mealTypes, meatOptions, stores } from '@/constants/data';
import { useCart } from '@/context/CartContext';

type ActiveFeature = 'meal-planner' | 'voice-order' | 'photo-recipe' | null;

export default function AIFeaturesScreen() {
  const [activeFeature, setActiveFeature] = useState<ActiveFeature>(null);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AI Features</Text>
        <Text style={styles.headerSubtitle}>Powered by artificial intelligence</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Meal Planner Card */}
        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => setActiveFeature('meal-planner')}
        >
          <LinearGradient
            colors={['#F59E0B', '#D97706']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.featureGradient}
          >
            <View style={styles.featureIcon}>
              <Ionicons name="calendar" size={32} color="#FFFFFF" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Meal Planner</Text>
              <Text style={styles.featureDescription}>
                Get personalized weekly meal plans based on your calorie goals and dietary preferences
              </Text>
              <View style={styles.featureAction}>
                <Text style={styles.featureActionText}>Start Planning</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Voice Order Card */}
        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => setActiveFeature('voice-order')}
        >
          <LinearGradient
            colors={['#3B82F6', '#2563EB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.featureGradient}
          >
            <View style={styles.featureIcon}>
              <Ionicons name="mic" size={32} color="#FFFFFF" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Voice Order</Text>
              <Text style={styles.featureDescription}>
                Browse stores and order by speaking. Ask for recipes and AI will find ingredients
              </Text>
              <View style={styles.featureAction}>
                <Text style={styles.featureActionText}>Start Speaking</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Photo Recipe Card */}
        <TouchableOpacity
          style={styles.featureCard}
          onPress={() => setActiveFeature('photo-recipe')}
        >
          <LinearGradient
            colors={['#EC4899', '#DB2777']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.featureGradient}
          >
            <View style={styles.featureIcon}>
              <Ionicons name="camera" size={32} color="#FFFFFF" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Snap & Cook</Text>
              <Text style={styles.featureDescription}>
                Upload a photo of any food and get the recipe, calories, and ingredients to buy
              </Text>
              <View style={styles.featureAction}>
                <Text style={styles.featureActionText}>Take Photo</Text>
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Quick Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.tipsTitle}>How it works</Text>
          <View style={styles.tipCard}>
            <View style={styles.tipNumber}>
              <Text style={styles.tipNumberText}>1</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipHeading}>Choose a Feature</Text>
              <Text style={styles.tipText}>Select meal planning, voice ordering, or photo recognition</Text>
            </View>
          </View>
          <View style={styles.tipCard}>
            <View style={styles.tipNumber}>
              <Text style={styles.tipNumberText}>2</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipHeading}>Tell Us What You Need</Text>
              <Text style={styles.tipText}>Set preferences, speak your order, or snap a photo</Text>
            </View>
          </View>
          <View style={styles.tipCard}>
            <View style={styles.tipNumber}>
              <Text style={styles.tipNumberText}>3</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipHeading}>Buy with One Click</Text>
              <Text style={styles.tipText}>AI finds ingredients from stores and adds them to your cart</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Meal Planner Modal */}
      <MealPlannerModal
        visible={activeFeature === 'meal-planner'}
        onClose={() => setActiveFeature(null)}
      />

      {/* Voice Order Modal */}
      <VoiceOrderModal
        visible={activeFeature === 'voice-order'}
        onClose={() => setActiveFeature(null)}
      />

      {/* Photo Recipe Modal */}
      <PhotoRecipeModal
        visible={activeFeature === 'photo-recipe'}
        onClose={() => setActiveFeature(null)}
      />
    </SafeAreaView>
  );
}

function MealPlannerModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [calories, setCalories] = useState(2000);
  const [selectedCuisine, setSelectedCuisine] = useState('indian');
  const [selectedDiet, setSelectedDiet] = useState('balanced');
  const [selectedMeats, setSelectedMeats] = useState<string[]>(['chicken']);
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedPlan({
        days: [
          { day: 'Monday', meals: [
            { type: 'Breakfast', name: 'Masala Dosa', calories: 380 },
            { type: 'Lunch', name: 'Butter Chicken with Rice', calories: 620 },
            { type: 'Dinner', name: 'Palak Paneer with Roti', calories: 480 },
          ]},
          { day: 'Tuesday', meals: [
            { type: 'Breakfast', name: 'Poha', calories: 290 },
            { type: 'Lunch', name: 'Chicken Biryani', calories: 550 },
            { type: 'Dinner', name: 'Dal Tadka with Naan', calories: 450 },
          ]},
        ],
      });
      setStep(3);
    }, 2000);
  };

  const handleClose = () => {
    setStep(1);
    setGeneratedPlan(null);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={modalStyles.container}>
        <View style={modalStyles.header}>
          <TouchableOpacity onPress={handleClose}>
            <Ionicons name="close" size={24} color={Colors.light.foreground} />
          </TouchableOpacity>
          <Text style={modalStyles.headerTitle}>Meal Planner</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={modalStyles.content}>
          {step === 1 && (
            <>
              {/* Calories */}
              <View style={modalStyles.section}>
                <Text style={modalStyles.sectionTitle}>Daily Calorie Goal</Text>
                <View style={modalStyles.calorieBox}>
                  <Ionicons name="flame" size={24} color={Colors.light.primary} />
                  <Text style={modalStyles.calorieValue}>{calories} kcal</Text>
                </View>
                <View style={modalStyles.calorieButtons}>
                  {[1500, 2000, 2500, 3000].map(cal => (
                    <TouchableOpacity
                      key={cal}
                      style={[modalStyles.calorieBtn, calories === cal && modalStyles.calorieBtnActive]}
                      onPress={() => setCalories(cal)}
                    >
                      <Text style={[modalStyles.calorieBtnText, calories === cal && modalStyles.calorieBtnTextActive]}>
                        {cal}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Cuisine */}
              <View style={modalStyles.section}>
                <Text style={modalStyles.sectionTitle}>Cuisine Type</Text>
                <View style={modalStyles.chipsContainer}>
                  {cuisineTypes.map(cuisine => (
                    <TouchableOpacity
                      key={cuisine.id}
                      style={[modalStyles.chip, selectedCuisine === cuisine.id && modalStyles.chipActive]}
                      onPress={() => setSelectedCuisine(cuisine.id)}
                    >
                      <Text style={modalStyles.chipFlag}>{cuisine.flag}</Text>
                      <Text style={[modalStyles.chipText, selectedCuisine === cuisine.id && modalStyles.chipTextActive]}>
                        {cuisine.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TouchableOpacity style={modalStyles.primaryButton} onPress={() => setStep(2)}>
                <Text style={modalStyles.primaryButtonText}>Next: Diet Preferences</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </>
          )}

          {step === 2 && (
            <>
              {/* Diet Type */}
              <View style={modalStyles.section}>
                <Text style={modalStyles.sectionTitle}>Diet Type</Text>
                <View style={modalStyles.chipsContainer}>
                  {mealTypes.map(type => (
                    <TouchableOpacity
                      key={type.id}
                      style={[modalStyles.chip, selectedDiet === type.id && modalStyles.chipActive]}
                      onPress={() => setSelectedDiet(type.id)}
                    >
                      <Ionicons
                        name={type.icon as keyof typeof Ionicons.glyphMap}
                        size={16}
                        color={selectedDiet === type.id ? '#FFFFFF' : Colors.light.foreground}
                      />
                      <Text style={[modalStyles.chipText, selectedDiet === type.id && modalStyles.chipTextActive]}>
                        {type.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Meat Options */}
              {selectedDiet === 'meat' || selectedDiet === 'balanced' ? (
                <View style={modalStyles.section}>
                  <Text style={modalStyles.sectionTitle}>Meat Preferences</Text>
                  <View style={modalStyles.chipsContainer}>
                    {meatOptions.map(meat => {
                      const isSelected = selectedMeats.includes(meat.id);
                      return (
                        <TouchableOpacity
                          key={meat.id}
                          style={[modalStyles.chip, isSelected && modalStyles.chipActive]}
                          onPress={() => {
                            if (isSelected) {
                              setSelectedMeats(prev => prev.filter(m => m !== meat.id));
                            } else {
                              setSelectedMeats(prev => [...prev, meat.id]);
                            }
                          }}
                        >
                          <Text style={[modalStyles.chipText, isSelected && modalStyles.chipTextActive]}>
                            {meat.name}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              ) : null}

              <View style={modalStyles.buttonRow}>
                <TouchableOpacity style={modalStyles.secondaryButton} onPress={() => setStep(1)}>
                  <Ionicons name="arrow-back" size={20} color={Colors.light.foreground} />
                  <Text style={modalStyles.secondaryButtonText}>Back</Text>
                </TouchableOpacity>
                <TouchableOpacity style={modalStyles.primaryButton} onPress={handleGenerate}>
                  {isGenerating ? (
                    <Text style={modalStyles.primaryButtonText}>Generating...</Text>
                  ) : (
                    <>
                      <Ionicons name="sparkles" size={20} color="#FFFFFF" />
                      <Text style={modalStyles.primaryButtonText}>Generate Plan</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </>
          )}

          {step === 3 && generatedPlan && (
            <>
              <View style={modalStyles.successHeader}>
                <Ionicons name="checkmark-circle" size={48} color={Colors.light.success} />
                <Text style={modalStyles.successTitle}>Meal Plan Generated!</Text>
                <Text style={modalStyles.successSubtitle}>Here's your personalized weekly plan</Text>
              </View>

              {generatedPlan.days.map((day: any) => (
                <View key={day.day} style={modalStyles.dayCard}>
                  <Text style={modalStyles.dayTitle}>{day.day}</Text>
                  {day.meals.map((meal: any, idx: number) => (
                    <View key={idx} style={modalStyles.mealRow}>
                      <Text style={modalStyles.mealType}>{meal.type}</Text>
                      <Text style={modalStyles.mealName}>{meal.name}</Text>
                      <Text style={modalStyles.mealCalories}>{meal.calories} kcal</Text>
                    </View>
                  ))}
                </View>
              ))}

              <TouchableOpacity
                style={modalStyles.primaryButton}
                onPress={() => {
                  handleClose();
                  router.push('/store/punjabi-dhaba');
                }}
              >
                <Ionicons name="cart" size={20} color="#FFFFFF" />
                <Text style={modalStyles.primaryButtonText}>Shop Ingredients</Text>
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

function VoiceOrderModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const { addItem } = useCart();

  const handleStartListening = () => {
    setIsListening(true);
    setTranscript('');
    setResponse('');
    
    // Simulate voice recognition
    setTimeout(() => {
      setTranscript('I want to order butter chicken and naan');
      setIsListening(false);
      
      setTimeout(() => {
        setResponse('I found Butter Chicken ($15.99) and Garlic Naan ($3.49) from Punjabi Dhaba. Would you like me to add them to your cart?');
      }, 1000);
    }, 3000);
  };

  const handleAddToCart = () => {
    addItem({
      id: 'pd-1',
      name: 'Butter Chicken',
      price: 15.99,
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
      category: 'Main Course',
    });
    addItem({
      id: 'pd-2',
      name: 'Garlic Naan',
      price: 3.49,
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400',
      category: 'Breads',
    });
    Alert.alert('Added to Cart', 'Items have been added to your cart!');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={modalStyles.container}>
        <View style={modalStyles.header}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="close" size={24} color={Colors.light.foreground} />
          </TouchableOpacity>
          <Text style={modalStyles.headerTitle}>Voice Order</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={modalStyles.voiceContent}>
          {/* Mic Button */}
          <TouchableOpacity
            style={[modalStyles.micButton, isListening && modalStyles.micButtonActive]}
            onPress={handleStartListening}
          >
            <Ionicons
              name={isListening ? 'mic' : 'mic-outline'}
              size={48}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <Text style={modalStyles.voiceHint}>
            {isListening ? 'Listening...' : 'Tap to speak'}
          </Text>

          {transcript ? (
            <View style={modalStyles.transcriptBox}>
              <Text style={modalStyles.transcriptLabel}>You said:</Text>
              <Text style={modalStyles.transcriptText}>"{transcript}"</Text>
            </View>
          ) : null}

          {response ? (
            <View style={modalStyles.responseBox}>
              <View style={modalStyles.responseHeader}>
                <Ionicons name="sparkles" size={20} color={Colors.light.primary} />
                <Text style={modalStyles.responseLabel}>AI Response</Text>
              </View>
              <Text style={modalStyles.responseText}>{response}</Text>
              <TouchableOpacity style={modalStyles.primaryButton} onPress={handleAddToCart}>
                <Ionicons name="cart" size={20} color="#FFFFFF" />
                <Text style={modalStyles.primaryButtonText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {/* Example Commands */}
          <View style={modalStyles.examplesSection}>
            <Text style={modalStyles.examplesTitle}>Try saying:</Text>
            <Text style={modalStyles.exampleText}>"Order butter chicken and naan"</Text>
            <Text style={modalStyles.exampleText}>"What's the recipe for biryani?"</Text>
            <Text style={modalStyles.exampleText}>"Add samosas to my cart"</Text>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

function PhotoRecipeModal({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { addItem } = useCart();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      analyzeImage();
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Camera permission is required to take photos');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      analyzeImage();
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        name: 'Butter Chicken',
        calories: 490,
        description: 'A rich, creamy tomato-based curry with tender chicken pieces, typically served with rice or naan.',
        ingredients: [
          { name: 'Chicken (boneless)', quantity: '500g', price: 8.99 },
          { name: 'Tomato Puree', quantity: '200ml', price: 2.49 },
          { name: 'Heavy Cream', quantity: '100ml', price: 3.99 },
          { name: 'Garam Masala', quantity: '2 tbsp', price: 5.49 },
          { name: 'Butter', quantity: '50g', price: 2.99 },
        ],
      });
    }, 2500);
  };

  const handleAddAll = () => {
    result.ingredients.forEach((ing: any, idx: number) => {
      addItem({
        id: `photo-${idx}`,
        name: ing.name,
        price: ing.price,
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400',
        category: 'Ingredients',
      });
    });
    Alert.alert('Added to Cart', 'All ingredients have been added to your cart!');
    onClose();
  };

  const handleClose = () => {
    setImage(null);
    setResult(null);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      <SafeAreaView style={modalStyles.container}>
        <View style={modalStyles.header}>
          <TouchableOpacity onPress={handleClose}>
            <Ionicons name="close" size={24} color={Colors.light.foreground} />
          </TouchableOpacity>
          <Text style={modalStyles.headerTitle}>Snap & Cook</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={modalStyles.content}>
          {!image ? (
            <View style={modalStyles.uploadSection}>
              <View style={modalStyles.uploadIcon}>
                <Ionicons name="camera" size={48} color={Colors.light.primary} />
              </View>
              <Text style={modalStyles.uploadTitle}>Upload Food Photo</Text>
              <Text style={modalStyles.uploadSubtitle}>
                Take a photo or select from gallery to get the recipe and ingredients
              </Text>
              <View style={modalStyles.uploadButtons}>
                <TouchableOpacity style={modalStyles.uploadButton} onPress={takePhoto}>
                  <Ionicons name="camera" size={24} color="#FFFFFF" />
                  <Text style={modalStyles.uploadButtonText}>Camera</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[modalStyles.uploadButton, modalStyles.uploadButtonSecondary]} onPress={pickImage}>
                  <Ionicons name="images" size={24} color={Colors.light.primary} />
                  <Text style={[modalStyles.uploadButtonText, { color: Colors.light.primary }]}>Gallery</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              <Image source={{ uri: image }} style={modalStyles.previewImage} />

              {isAnalyzing ? (
                <View style={modalStyles.analyzingBox}>
                  <Ionicons name="sparkles" size={32} color={Colors.light.primary} />
                  <Text style={modalStyles.analyzingText}>Analyzing your food...</Text>
                </View>
              ) : result ? (
                <>
                  <View style={modalStyles.resultCard}>
                    <Text style={modalStyles.resultName}>{result.name}</Text>
                    <View style={modalStyles.resultMeta}>
                      <View style={modalStyles.calorieTag}>
                        <Ionicons name="flame" size={14} color={Colors.light.primary} />
                        <Text style={modalStyles.calorieTagText}>{result.calories} kcal</Text>
                      </View>
                    </View>
                    <Text style={modalStyles.resultDescription}>{result.description}</Text>
                  </View>

                  <View style={modalStyles.ingredientsSection}>
                    <Text style={modalStyles.ingredientsTitle}>Ingredients to Buy</Text>
                    {result.ingredients.map((ing: any, idx: number) => (
                      <View key={idx} style={modalStyles.ingredientRow}>
                        <View style={modalStyles.ingredientInfo}>
                          <Text style={modalStyles.ingredientName}>{ing.name}</Text>
                          <Text style={modalStyles.ingredientQty}>{ing.quantity}</Text>
                        </View>
                        <Text style={modalStyles.ingredientPrice}>${ing.price.toFixed(2)}</Text>
                      </View>
                    ))}
                    <View style={modalStyles.totalRow}>
                      <Text style={modalStyles.totalLabel}>Total</Text>
                      <Text style={modalStyles.totalPrice}>
                        ${result.ingredients.reduce((sum: number, ing: any) => sum + ing.price, 0).toFixed(2)}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity style={modalStyles.primaryButton} onPress={handleAddAll}>
                    <Ionicons name="cart" size={20} color="#FFFFFF" />
                    <Text style={modalStyles.primaryButtonText}>Add All to Cart</Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTitle: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.light.foreground,
  },
  headerSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    marginTop: 4,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  featureCard: {
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
  },
  featureGradient: {
    padding: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.lg,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.xl,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: Spacing.xs,
  },
  featureDescription: {
    fontSize: FontSizes.sm,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  featureAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  featureActionText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  tipsSection: {
    marginTop: Spacing.xl,
  },
  tipsTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.lg,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  tipNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipNumberText: {
    fontSize: FontSizes.sm,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  tipContent: {
    flex: 1,
  },
  tipHeading: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: 2,
  },
  tipText: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    lineHeight: 18,
  },
});

const modalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  headerTitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing['4xl'],
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
  },
  calorieBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    padding: Spacing.lg,
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
  },
  calorieValue: {
    fontSize: FontSizes['2xl'],
    fontWeight: '700',
    color: Colors.light.primary,
  },
  calorieButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  calorieBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.light.muted,
    alignItems: 'center',
  },
  calorieBtnActive: {
    backgroundColor: Colors.light.primary,
  },
  calorieBtnText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  calorieBtnTextActive: {
    color: '#FFFFFF',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.light.muted,
  },
  chipActive: {
    backgroundColor: Colors.light.primary,
  },
  chipFlag: {
    fontSize: 14,
  },
  chipText: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.light.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xl,
    marginTop: Spacing.lg,
  },
  primaryButtonText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  secondaryButtonText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  successHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  successTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginTop: Spacing.md,
  },
  successSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
  },
  dayCard: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  dayTitle: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
  },
  mealRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  mealType: {
    width: 80,
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  mealName: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.light.foreground,
  },
  mealCalories: {
    fontSize: FontSizes.xs,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  voiceContent: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.xl,
  },
  micButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  micButtonActive: {
    backgroundColor: Colors.light.error,
  },
  voiceHint: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.xl,
  },
  transcriptBox: {
    width: '100%',
    padding: Spacing.lg,
    backgroundColor: Colors.light.muted,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
  },
  transcriptLabel: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
    marginBottom: Spacing.xs,
  },
  transcriptText: {
    fontSize: FontSizes.md,
    color: Colors.light.foreground,
    fontStyle: 'italic',
  },
  responseBox: {
    width: '100%',
    padding: Spacing.lg,
    backgroundColor: Colors.light.accent,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  responseLabel: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  responseText: {
    fontSize: FontSizes.md,
    color: Colors.light.foreground,
    lineHeight: 22,
  },
  examplesSection: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  examplesTitle: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    marginBottom: Spacing.md,
  },
  exampleText: {
    fontSize: FontSizes.sm,
    color: Colors.light.foreground,
    marginBottom: Spacing.xs,
  },
  uploadSection: {
    alignItems: 'center',
    paddingVertical: Spacing['4xl'],
  },
  uploadIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.light.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  uploadTitle: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  uploadSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  uploadButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.light.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xl,
  },
  uploadButtonSecondary: {
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  uploadButtonText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  previewImage: {
    width: '100%',
    height: 200,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
  },
  analyzingBox: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  analyzingText: {
    fontSize: FontSizes.md,
    color: Colors.light.foreground,
    marginTop: Spacing.md,
  },
  resultCard: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  resultName: {
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.light.foreground,
    marginBottom: Spacing.sm,
  },
  resultMeta: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  calorieTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.light.accent,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  calorieTagText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  resultDescription: {
    fontSize: FontSizes.sm,
    color: Colors.light.mutedForeground,
    lineHeight: 20,
  },
  ingredientsSection: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  ingredientsTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
    marginBottom: Spacing.md,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  ingredientInfo: {},
  ingredientName: {
    fontSize: FontSizes.sm,
    fontWeight: '500',
    color: Colors.light.foreground,
  },
  ingredientQty: {
    fontSize: FontSizes.xs,
    color: Colors.light.mutedForeground,
  },
  ingredientPrice: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.primary,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
  },
  totalLabel: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.foreground,
  },
  totalPrice: {
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: Colors.light.primary,
  },
});
