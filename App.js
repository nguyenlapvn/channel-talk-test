import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Linking,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5, Entypo } from '@expo/vector-icons';
import { ChannelIO } from 'react-native-channel-plugin';

const PROFILE = {
  name: 'Nguyễn Lập',
  jobTitle: 'Lập trình Web',
  phone: '0123 456 789',
  email: 'nguyenlap@email.com',
  address: 'TP. Hồ Chí Minh, Việt Nam',
  bio: 'Xin chào! Tôi là một lập trình viên web đam mê xây dựng các ứng dụng web hiện đại, tối ưu và thân thiện với người dùng.',
  skills: [
    { name: 'HTML / CSS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React / React Native', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'TypeScript', level: 70 },
    { name: 'Git / GitHub', level: 80 },
  ],
  projects: [
    {
      title: 'Website Thương mại điện tử',
      description: 'Xây dựng website bán hàng trực tuyến với React, Node.js và MongoDB.',
      tech: ['React', 'Node.js', 'MongoDB'],
    },
    {
      title: 'Ứng dụng Quản lý công việc',
      description: 'Ứng dụng quản lý task cá nhân với tính năng drag & drop, thông báo nhắc nhở.',
      tech: ['React', 'Firebase'],
    },
    {
      title: 'Landing Page doanh nghiệp',
      description: 'Thiết kế và phát triển landing page responsive cho doanh nghiệp.',
      tech: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'Blog cá nhân',
      description: 'Blog cá nhân với hệ thống quản lý bài viết, hỗ trợ Markdown.',
      tech: ['Next.js', 'Tailwind CSS'],
    },
  ],
};

function SkillBar({ name, level }) {
  return (
    <View style={styles.skillItem}>
      <View style={styles.skillHeader}>
        <Text style={styles.skillName}>{name}</Text>
        <Text style={styles.skillPercent}>{level}%</Text>
      </View>
      <View style={styles.skillBarBg}>
        <View style={[styles.skillBarFill, { width: `${level}%` }]} />
      </View>
    </View>
  );
}

function ProjectCard({ title, description, tech }) {
  return (
    <View style={styles.projectCard}>
      <View style={styles.projectIconWrap}>
        <Ionicons name="folder-open" size={22} color="#fff" />
      </View>
      <View style={styles.projectContent}>
        <Text style={styles.projectTitle}>{title}</Text>
        <Text style={styles.projectDesc}>{description}</Text>
        <View style={styles.techRow}>
          {tech.map((t) => (
            <View key={t} style={styles.techBadge}>
              <Text style={styles.techText}>{t}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function ContactRow({ icon, text, onPress }) {
  return (
    <TouchableOpacity style={styles.contactRow} onPress={onPress} activeOpacity={0.7}>
      {icon}
      <Text style={styles.contactText}>{text}</Text>
    </TouchableOpacity>
  );
}

function SectionTitle({ icon, title }) {
  return (
    <View style={styles.sectionTitleRow}>
      {icon}
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

export default function App() {
  const [channelReady, setChannelReady] = useState(false);

  useEffect(() => {
    ChannelIO.boot({
      pluginKey: 'XXXX',
    }).then((result) => {
      console.log('ChannelIO boot result:', JSON.stringify(result));
      if (result.status === 'SUCCESS') {
        setChannelReady(true);
      } else {
        Alert.alert('Channel Talk', 'Boot failed: ' + result.status);
      }
    }).catch((err) => {
      console.log('ChannelIO boot error:', err);
      Alert.alert('Channel Talk', 'Boot error: ' + String(err));
    });

    return () => {
      ChannelIO.shutdown();
    };
  }, []);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>NL</Text>
            </View>
          </View>
          <Text style={styles.name}>{PROFILE.name}</Text>
          <View style={styles.jobBadge}>
            <MaterialIcons name="code" size={16} color="#fff" />
            <Text style={styles.jobTitle}>{PROFILE.jobTitle}</Text>
          </View>
          <Text style={styles.bio}>{PROFILE.bio}</Text>
        </View>

        {/* Thông tin liên hệ */}
        <View style={styles.section}>
          <SectionTitle
            icon={<MaterialIcons name="contact-mail" size={22} color="#4F46E5" />}
            title="Thông tin liên hệ"
          />
          <View style={styles.contactCard}>
            <ContactRow
              icon={<Ionicons name="call" size={20} color="#4F46E5" />}
              text={PROFILE.phone}
              onPress={() => Linking.openURL(`tel:${PROFILE.phone.replace(/\s/g, '')}`)}
            />
            <View style={styles.contactDivider} />
            <ContactRow
              icon={<MaterialIcons name="email" size={20} color="#4F46E5" />}
              text={PROFILE.email}
              onPress={() => Linking.openURL(`mailto:${PROFILE.email}`)}
            />
            <View style={styles.contactDivider} />
            <ContactRow
              icon={<Entypo name="location-pin" size={20} color="#4F46E5" />}
              text={PROFILE.address}
            />
          </View>
        </View>

        {/* Kỹ năng */}
        <View style={styles.section}>
          <SectionTitle
            icon={<FontAwesome5 name="tools" size={18} color="#4F46E5" />}
            title="Kỹ năng"
          />
          <View style={styles.skillsCard}>
            {PROFILE.skills.map((s) => (
              <SkillBar key={s.name} name={s.name} level={s.level} />
            ))}
          </View>
        </View>

        {/* Dự án */}
        <View style={styles.section}>
          <SectionTitle
            icon={<Ionicons name="rocket" size={20} color="#4F46E5" />}
            title="Dự án đã thực hiện"
          />
          {PROFILE.projects.map((p) => (
            <ProjectCard key={p.title} title={p.title} description={p.description} tech={p.tech} />
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with React Native & Expo</Text>
        </View>
      </ScrollView>

      {/* Nút mở Channel Talk */}
      {channelReady && (
        <TouchableOpacity
          style={styles.chatFab}
          activeOpacity={0.8}
          onPress={() => ChannelIO.showMessenger()}
        >
          <Ionicons name="chatbubble-ellipses" size={26} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F0F0F5',
  },
  scrollContent: {
    paddingBottom: 40,
  },

  /* ---- Header ---- */
  header: {
    backgroundColor: '#4F46E5',
    paddingTop: 60,
    paddingBottom: 36,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarRing: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#3730A3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#fff',
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  jobBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
    marginBottom: 14,
  },
  jobTitle: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  bio: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 21,
  },

  /* ---- Sections ---- */
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E1B4B',
  },

  /* ---- Contact ---- */
  contactCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 10,
  },
  contactText: {
    fontSize: 15,
    color: '#374151',
  },
  contactDivider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },

  /* ---- Skills ---- */
  skillsCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    gap: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  skillItem: {
    gap: 6,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  skillName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  skillPercent: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '600',
  },
  skillBarBg: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  skillBarFill: {
    height: 8,
    backgroundColor: '#4F46E5',
    borderRadius: 4,
  },

  /* ---- Projects ---- */
  projectCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    gap: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  projectIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  projectContent: {
    flex: 1,
    gap: 6,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1B4B',
  },
  projectDesc: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 19,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  techBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  techText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '600',
  },

  /* ---- Footer ---- */
  footer: {
    alignItems: 'center',
    marginTop: 30,
    paddingBottom: 10,
  },
  footerText: {
    fontSize: 12,
    color: '#9CA3AF',
  },

  /* ---- Chat FAB ---- */
  chatFab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});
