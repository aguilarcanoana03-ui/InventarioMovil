import React from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import colors from '../theme/colors';

const MovementsScreen = ({ movimientos }) => {

  // 1. Calcular las estadísticas de movimientos

  const totalEntradas = movimientos.filter(
    m => m.tipo === 'entrada'
  ).length;

  const totalSalidas = movimientos.filter(
    m => m.tipo === 'salida'
  ).length;

  // 2. Interfaz

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Historial de movimientos
      </Text>

      <Text style={styles.subtitle}>
        Control de entradas y salidas
      </Text>

      {/* Resumen de movimientos */}

      <View style={styles.summaryCard}>

        <Text style={styles.summaryLabel}>
          TOTAL DE MOVIMIENTOS
        </Text>

        <Text style={styles.summaryNumber}>
          {movimientos.length}
        </Text>

        <Text style={styles.description}>
          Operaciones registradas
        </Text>

      </View>

      {/* Estadísticas de entradas y salidas */}

      <View style={styles.row}>

        <View style={styles.entryCard}>

          <Text style={styles.entryText}>
            Entradas
          </Text>

          <Text style={styles.entryNumber}>
            {totalEntradas}
          </Text>

        </View>

        <View style={styles.exitCard}>

          <Text style={styles.exitText}>
            Salidas
          </Text>

          <Text style={styles.exitNumber}>
            {totalSalidas}
          </Text>

        </View>

      </View>

      <Text style={styles.sectionTitle}>
        Movimientos registrados
      </Text>

      {/* Lista de movimientos */}

      <FlatList

        data={movimientos}

        keyExtractor={item => item.id}

        showsVerticalScrollIndicator={false}

        ListEmptyComponent={

          <View style={styles.emptyCard}>

            <Text style={styles.empty}>
              No hay movimientos registrados.
            </Text>

          </View>

        }

        renderItem={({ item }) => (

          <View style={[
            styles.card,

            item.tipo === 'entrada'
              ? styles.entryBorder
              : styles.exitBorder
          ]}>

            {/* Nombre y cantidad */}

            <View style={styles.cardRow}>

              <View style={styles.info}>

                <Text style={styles.productName}>
                  {item.nombreProducto}
                </Text>

                <Text style={[
                  styles.type,

                  item.tipo === 'entrada'
                    ? styles.entryText
                    : styles.exitText
                ]}>

                  {item.tipo === 'entrada'
                    ? 'Entrada'
                    : 'Salida'}

                </Text>

              </View>

              <Text style={[
                styles.quantity,

                item.tipo === 'entrada'
                  ? styles.entryText
                  : styles.exitText
              ]}>

                {item.tipo === 'entrada' ? '+' : '-'}
                {item.cantidad}

              </Text>

            </View>

            <View style={styles.divider} />

            {/* Información del movimiento */}

            <Text style={styles.reason}>
              Motivo: {item.motivo}
            </Text>

            <Text style={styles.date}>
              {new Date(item.fecha).toLocaleString('es-PY')}
            </Text>

          </View>

        )}

      />

    </View>
  );
};

// 3. Estilos del diseño oscuro

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 18,
    backgroundColor: colors.background,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },

  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 22,
  },

  summaryCard: {
    backgroundColor: colors.primaryLight,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 14,
    padding: 20,
    marginBottom: 15,
  },

  summaryLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: colors.accent,
    letterSpacing: 1,
  },

  summaryNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.text,
    marginVertical: 8,
  },

  description: {
    color: colors.textSecondary,
    fontSize: 12,
  },

  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 25,
  },

  entryCard: {
    flex: 1,
    backgroundColor: '#064E3B',
    borderWidth: 1,
    borderColor: colors.success,
    borderRadius: 12,
    padding: 15,
  },

  exitCard: {
    flex: 1,
    backgroundColor: colors.dangerBackground,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 12,
    padding: 15,
  },

  entryText: {
    color: colors.success,
  },

  exitText: {
    color: colors.danger,
  },

  entryNumber: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.success,
    marginTop: 8,
  },

  exitNumber: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.danger,
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 15,
  },

  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  entryBorder: {
    borderLeftColor: colors.success,
  },

  exitBorder: {
    borderLeftColor: colors.danger,
  },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  info: {
    flex: 1,
  },

  productName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 6,
  },

  quantity: {
    fontSize: 27,
    fontWeight: 'bold',
    marginLeft: 12,
  },

  type: {
    fontSize: 13,
    fontWeight: 'bold',
  },

  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 12,
  },

  reason: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 6,
  },

  date: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  emptyCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 25,
  },

  empty: {
    color: colors.textSecondary,
    textAlign: 'center',
  },

});

export default MovementsScreen;