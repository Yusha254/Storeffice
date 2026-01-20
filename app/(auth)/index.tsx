import { useState } from 'react';
import { Pressable, TextInput } from 'react-native';
import { View, Text } from '@/components/Themed';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface AuthScreenProps {
  onLogin: (email: string, password: string) => void;
}

type AuthMode = 'login' | 'signup' | 'forgot';

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>('login');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  function handleSubmit() {
    if (mode === 'forgot') {
      console.log('Reset link sent to:', email);
      return;
    }

    onLogin(email, password);
  }

  return (
    <View className="flex-1 items-center justify-center px-4">

      {/* Card */}
      <View
        className="w-full max-w-md p-6 rounded-3xl"
        lightColor="#ffffff"
        darkColor="#13261b"
      >
        {/* Header */}
        <View className="items-center mb-6">
          <View
            className="w-16 h-16 rounded-3xl items-center justify-center mb-4"
            lightColor="#A5D6A7"
            darkColor="#1b3a2a"
          >
            <MaterialCommunityIcons
              name="office-building"
              size={28}
            />
          </View>

          <Text className="text-3xl font-bold">
            Storeffice
          </Text>

          <Text
            className="text-sm"
            lightColor="#388E3C"
            darkColor="#A5D6A7"
          >
            Your business hub
          </Text>
        </View>

        {/* Tabs */}
        <View
          className="flex-row p-1 rounded-2xl mb-6"
          lightColor="#E8F5E9"
          darkColor="#1b3a2a"
        >
          <Tab label="Login" active={mode === 'login'} onPress={() => setMode('login')} />
          <Tab label="Sign Up" active={mode === 'signup'} onPress={() => setMode('signup')} />
          <Tab label="Forgot" active={mode === 'forgot'} onPress={() => setMode('forgot')} />
        </View>

        {/* Form */}
        <View className="space-y-4">

          {mode === 'signup' && (
            <Input
              label="Full Name"
              placeholder="John Doe"
              value={name}
              onChange={setName}
            />
          )}

          <Input
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={setEmail}
          />

          {mode !== 'forgot' && (
            <Input
              label="Password"
              placeholder="••••••••"
              secure
              value={password}
              onChange={setPassword}
            />
          )}

          {mode === 'login' && (
            <Pressable onPress={() => setMode('forgot')}>
              <Text
                className="text-right text-sm"
                lightColor="#2E7D32"
                darkColor="#A5D6A7"
              >
                Forgot password?
              </Text>
            </Pressable>
          )}

          {/* Submit */}
          <Pressable onPress={handleSubmit}>
            <View
              className="py-3 rounded-xl items-center"
              lightColor="#2E7D32"
              darkColor="#1b3a2a"
            >
              <Text
                className="font-semibold text-lg"
                lightColor="#ffffff"
                darkColor="#C8E6C9"
              >
                {mode === 'login'
                  ? 'Login'
                  : mode === 'signup'
                  ? 'Create Account'
                  : 'Send Reset Link'}
              </Text>
            </View>
          </Pressable>
        </View>

        {/* Demo accounts */}
        {mode === 'login' && (
          <View className="pt-6 mt-6 border-t">

            <Text
              className="text-center text-sm mb-3"
              lightColor="#388E3C"
              darkColor="#A5D6A7"
            >
              Quick demo access:
            </Text>

            <View className="flex-row justify-between">
              <DemoButton label="Customer" onPress={() => onLogin('customer@demo.com', 'demo')} />
              <DemoButton label="Store" onPress={() => onLogin('store@demo.com', 'demo')} />
              <DemoButton label="Owner" onPress={() => onLogin('owner@demo.com', 'demo')} />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Tab({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="flex-1">
      <View
        className="py-2 rounded-xl items-center"
        lightColor={active ? '#ffffff' : undefined}
        darkColor={active ? '#13261b' : undefined}
      >
        <Text
          className="font-medium"
          lightColor={active ? '#2E7D32' : '#388E3C'}
          darkColor={active ? '#C8E6C9' : '#A5D6A7'}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

function Input({
  label,
  placeholder,
  value,
  onChange,
  secure,
}: {
  label: string;
  placeholder: string;
  value: string;
  secure?: boolean;
  onChange: (v: string) => void;
}) {
  return (
    <View>
      <Text className="mb-1 text-sm">
        {label}
      </Text>

      <View
        className="rounded-xl px-4 py-3"
        lightColor="#E8F5E9"
        darkColor="#1b3a2a"
      >
        <TextInput
          placeholder={placeholder}
          value={value}
          secureTextEntry={secure}
          onChangeText={onChange}
          placeholderTextColor="#9E9E9E"
        />
      </View>
    </View>
  );
}

function DemoButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress}>
      <View
        className="px-4 py-2 rounded-xl"
        lightColor="#E8F5E9"
        darkColor="#1b3a2a"
      >
        <Text className="text-sm">
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
