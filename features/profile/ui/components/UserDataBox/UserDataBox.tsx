import { type FC, Fragment } from 'react';
import { Pressable, View } from 'react-native';
import { BaseSkeleton, CustomText } from '@/features/core/design-system';
import { styles } from '@/features/profile/ui/components/UserDataBox/UserDataBox.style';
import type { Trip } from '@/features/trips';

type UserDataBoxProps = {
  totalTrips: number;
  favoriteTrips: Trip[];
  /** `undefined` while the balance loads. */
  userTokens: number | undefined;
  onPress: () => void;
};

export const UserDataBox: FC<UserDataBoxProps> = ({ totalTrips, favoriteTrips, userTokens, onPress }) => {
  return (
    <Pressable
      style={({ pressed }) => [styles.userDataContainer, pressed && styles.pressed]}
      onPress={totalTrips > 0 ? onPress : undefined}
    >
      {totalTrips > 0 && (
        <Fragment>
          <View style={styles.userDataItem}>
            <CustomText text="PROFILE.LABEL.TOTAL_TRIPS" style={styles.userDataLabel} />
            <View style={styles.userDataValueContainer}>
              <CustomText text={totalTrips?.toString() ?? '0'} style={styles.userDataValue} />
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.userDataItem}>
            <CustomText text="PROFILE.LABEL.FAVORITE_TRIPS" style={styles.userDataLabel} />
            <View style={styles.userDataValueContainer}>
              <CustomText text={favoriteTrips?.length?.toString() ?? '0'} style={styles.userDataValue} />
            </View>
          </View>
          <View style={styles.divider} />
        </Fragment>
      )}
      <View style={styles.userDataItem}>
        <CustomText text="PROFILE.LABEL.REMAINING_TOKENS" style={styles.userDataLabel} />
        {userTokens === undefined ? (
          <View style={styles.userDataValueContainer}>
            <BaseSkeleton style={styles.valueSkeleton} />
          </View>
        ) : (
          <View style={[styles.userDataValueContainer, styles.capStatusContainer]}>
            <CustomText text={userTokens.toString()} style={[styles.userDataValue, styles.capStatusText]} />
          </View>
        )}
      </View>
    </Pressable>
  );
};
