import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  totalKzt: number;
};

export default function CurrencyCard({ totalKzt }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Currency Exchange</Text>

      <View style={styles.row}>
        <View>
          <Text style={styles.label}>Total Balance</Text>
          <Text style={styles.amount}>
            ₸ {totalKzt.toLocaleString('en-US')}
          </Text>
        </View>

        <View style={styles.currency}>
          <Text style={styles.currencyText}>KZT</Text>
        </View>
      </View>

      <Text style={styles.description}>
        Your balance in Kazakhstani Tenge
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    padding: 18,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#202B50',
    marginBottom: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#929BB2',
    fontSize: 12,
  },
  amount: {
    color: '#202B50',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 6,
  },
  currency: {
    backgroundColor: '#E9EEFF',
    padding: 12,
    borderRadius: 12,
  },
  currencyText: {
    color: '#365FF5',
    fontWeight: 'bold',
  },
  description: {
    color: '#929BB2',
    fontSize: 11,
    marginTop: 15,
  },
});