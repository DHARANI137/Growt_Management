'use client';

import { useState, useEffect } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  Search, 
  Upload, 
  MapPin, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle, 
  Camera,
  Clock,
  Phone,
  Mail,
  Eye,
  Sparkles,
  Users,
  Shield,
  Bell,
  FileText,
  Image as ImageIcon,
  Zap,
  Heart,
  Star
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import * as z from 'zod';

// Enhanced schema for the form
const EnhancedLostAndFoundSchema = z.object({
  reportType: z.enum(['Lost Item', 'Lost Person', 'Found Item', 'Found Person']),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(10, 'Please provide a detailed description'),
  lastSeenLocation: z.string().min(1, 'Location is required'),
  contactInfo: z.string().min(10, 'Contact information is required'),
  contactMethod: z.enum(['phone', 'email', 'both']),
  alternateContact: z.string().optional(),
  timeLastSeen: z.string(),
  urgencyLevel: z.enum(['low', 'medium', 'high', 'emergency']),
  photoDataUri: z.string().optional(),
  additionalNotes: z.string().optional(),
  rewardOffered: z.boolean().default(false),
  rewardAmount: z.string().optional(),
});

type EnhancedLostAndFoundInput = z.infer<typeof EnhancedLostAndFoundSchema>;

interface LostItem {
  id: string;
  type: 'lost' | 'found';
  category: string;
  description: string;
  location: string;
  time: string;
  status: 'active' | 'resolved' | 'investigating';
  contactInfo: string;
  image?: string;
  urgency: string;
  reward?: string;
}

const mockRecentItems: LostItem[] = [
  {
    id: 'LF001',
    type: 'lost',
    category: 'Mobile Phone',
    description: 'iPhone 14 Pro in blue case with temple stickers',
    location: 'Main Prayer Hall',
    time: '2 hours ago',
    status: 'active',
    contactInfo: '+91 98765 43210',
    urgency: 'high'
  },
  {
    id: 'LF002',
    type: 'found',
    category: 'Jewelry',
    description: 'Gold bracelet with religious engravings',
    location: 'Temple Garden',
    time: '4 hours ago',
    status: 'active',
    contactInfo: 'temple.security@temple.org',
    urgency: 'medium'
  },
  {
    id: 'LF003',
    type: 'lost',
    category: 'Documents',
    description: 'Passport and travel documents in leather wallet',
    location: 'Parking Area B',
    time: '6 hours ago',
    status: 'investigating',
    contactInfo: '+91 98765 43211',
    urgency: 'high',
    reward: '₹5,000'
  }
];

export default function EnhancedLostAndFound() {
  const [activeTab, setActiveTab] = useState('report');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [recentItems, setRecentItems] = useState<LostItem[]>(mockRecentItems);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<EnhancedLostAndFoundInput>({
    resolver: zodResolver(EnhancedLostAndFoundSchema),
    defaultValues: {
      reportType: 'Lost Item',
      category: '',
      description: '',
      lastSeenLocation: '',
      contactInfo: '',
      contactMethod: 'phone',
      alternateContact: '',
      timeLastSeen: '',
      urgencyLevel: 'medium',
      photoDataUri: '',
      additionalNotes: '',
      rewardOffered: false,
      rewardAmount: '',
    },
  });

  const watchRewardOffered = form.watch('rewardOffered');

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        form.setValue('photoDataUri', result);
        setSelectedImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit: SubmitHandler<EnhancedLostAndFoundInput> = async (data) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitSuccess(true);
      toast({
        title: 'Report Submitted Successfully!',
        description: `Your report ID is LF${Date.now().toString().slice(-6)}. You'll receive updates via ${data.contactMethod}.`,
      });
      
      // Reset form
      form.reset();
      setSelectedImage(null);
      
      // Switch to tracking tab
      setTimeout(() => {
        setActiveTab('track');
        setSubmitSuccess(false);
      }, 2000);
      
    } catch (error) {
      toast({
        title: 'Submission Failed',
        description: 'Please try again or contact temple support.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'emergency': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'investigating': return 'bg-blue-100 text-blue-800';
      default: return 'bg-orange-100 text-orange-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <Card className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Search className="h-8 w-8" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold">🔍 Sacred Lost & Found Center</CardTitle>
                <p className="text-blue-100 text-lg mt-1">AI-powered recovery system for divine pilgrims</p>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">97%</div>
              <div className="text-sm text-blue-100">Recovery Rate</div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-gradient-to-r from-blue-100 to-indigo-100">
          <TabsTrigger value="report" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Report
          </TabsTrigger>
          <TabsTrigger value="browse" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Browse
          </TabsTrigger>
          <TabsTrigger value="track" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Track
          </TabsTrigger>
          <TabsTrigger value="ai-help" className="flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            AI Assistant
          </TabsTrigger>
        </TabsList>

        <TabsContent value="report" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Enhanced Report Form */}
            <Card className="border-2 border-blue-200 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <FileText className="h-6 w-6 text-blue-600" />
                  Submit New Report
                </CardTitle>
                <CardDescription>
                  Our AI system will help match your item with found objects
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="reportType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              Report Type
                            </FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Lost Item">Lost Item</SelectItem>
                                <SelectItem value="Lost Person">Lost Person</SelectItem>
                                <SelectItem value="Found Item">Found Item</SelectItem>
                                <SelectItem value="Found Person">Found Person</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Mobile Phone">📱 Mobile Phone</SelectItem>
                                <SelectItem value="Wallet/Purse">👛 Wallet/Purse</SelectItem>
                                <SelectItem value="Jewelry">💍 Jewelry</SelectItem>
                                <SelectItem value="Documents">📄 Documents</SelectItem>
                                <SelectItem value="Keys">🗝️ Keys</SelectItem>
                                <SelectItem value="Bag/Luggage">🎒 Bag/Luggage</SelectItem>
                                <SelectItem value="Electronics">💻 Electronics</SelectItem>
                                <SelectItem value="Clothing">👕 Clothing</SelectItem>
                                <SelectItem value="Religious Items">🕉️ Religious Items</SelectItem>
                                <SelectItem value="Other">🔍 Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <MessageSquare className="h-4 w-4" />
                            Detailed Description
                          </FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe the item/person in detail: color, brand, distinctive features, clothing, etc." 
                              className="min-h-[100px]"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="lastSeenLocation"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              Last Seen Location
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Main Prayer Hall" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="timeLastSeen"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              Time Last Seen
                            </FormLabel>
                            <FormControl>
                              <Input type="datetime-local" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="contactInfo"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              Primary Contact
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Phone or email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="urgencyLevel"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex items-center gap-2">
                              <AlertCircle className="h-4 w-4" />
                              Urgency Level
                            </FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select urgency" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="low">🟢 Low</SelectItem>
                                <SelectItem value="medium">🟡 Medium</SelectItem>
                                <SelectItem value="high">🟠 High</SelectItem>
                                <SelectItem value="emergency">🔴 Emergency</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm font-medium">
                        <Camera className="h-4 w-4" />
                        Photo (Highly Recommended)
                      </label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                        {selectedImage ? (
                          <div className="space-y-2">
                            <img 
                              src={selectedImage} 
                              alt="Uploaded" 
                              className="max-h-32 mx-auto rounded-lg"
                            />
                            <Button 
                              type="button" 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setSelectedImage(null);
                                form.setValue('photoDataUri', '');
                              }}
                            >
                              Remove
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <ImageIcon className="h-12 w-12 mx-auto text-gray-400" />
                            <div>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                                id="image-upload"
                              />
                              <label htmlFor="image-upload" className="cursor-pointer text-blue-600 hover:text-blue-800">
                                Click to upload or drag and drop
                              </label>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Reward Section */}
                    <div className="space-y-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <FormField
                        control={form.control}
                        name="rewardOffered"
                        render={({ field }) => (
                          <FormItem className="flex items-center space-x-2">
                            <FormControl>
                              <input
                                type="checkbox"
                                checked={field.value}
                                onChange={field.onChange}
                                className="h-4 w-4"
                              />
                            </FormControl>
                            <FormLabel className="flex items-center gap-2 cursor-pointer">
                              <Heart className="h-4 w-4 text-amber-600" />
                              Offer Reward (Optional)
                            </FormLabel>
                          </FormItem>
                        )}
                      />

                      {watchRewardOffered && (
                        <FormField
                          control={form.control}
                          name="rewardAmount"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Reward Amount</FormLabel>
                              <FormControl>
                                <Input placeholder="e.g., ₹1,000 or description" {...field} />
                              </FormControl>
                            </FormItem>
                          )}
                        />
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting} 
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            className="h-4 w-4 mr-2"
                          >
                            <Zap className="h-4 w-4" />
                          </motion.div>
                          Submitting Report...
                        </>
                      ) : (
                        <>
                          <Search className="h-4 w-4 mr-2" />
                          Submit Report
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Status and Success Display */}
            <div className="space-y-6">
              <Card className="border-2 border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-800">
                    <Shield className="h-6 w-6" />
                    Report Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <AnimatePresence mode="wait">
                    {isSubmitting && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center space-y-4"
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="h-16 w-16 mx-auto text-blue-600"
                        >
                          <Sparkles className="h-16 w-16" />
                        </motion.div>
                        <div>
                          <h3 className="text-lg font-semibold text-blue-800">Processing Your Report</h3>
                          <p className="text-sm text-blue-600">AI is analyzing your submission...</p>
                        </div>
                      </motion.div>
                    )}

                    {submitSuccess && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="text-center space-y-4"
                      >
                        <CheckCircle className="h-16 w-16 mx-auto text-green-600" />
                        <div>
                          <h3 className="text-lg font-semibold text-green-800">Report Submitted Successfully!</h3>
                          <p className="text-sm text-green-600">You'll receive updates shortly</p>
                        </div>
                      </motion.div>
                    )}

                    {!isSubmitting && !submitSuccess && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center space-y-4"
                      >
                        <div className="h-16 w-16 mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
                          <Search className="h-8 w-8 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800">Ready to Help</h3>
                          <p className="text-sm text-gray-600">Fill out the form to submit your report</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>

              {/* Quick Tips */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-800">
                    <Sparkles className="h-5 w-5" />
                    AI Tips for Better Recovery
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <Camera className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-blue-800">Upload a Clear Photo</p>
                      <p className="text-sm text-blue-600">Images increase recovery chances by 85%</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-green-800">Be Specific</p>
                      <p className="text-sm text-green-600">Include brands, colors, and unique features</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <MapPin className="h-5 w-5 text-purple-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-purple-800">Precise Location</p>
                      <p className="text-sm text-purple-600">Exact location helps our search teams</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="browse" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={cn(
                  "border-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105",
                  item.type === 'lost' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'
                )}>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <Badge 
                        className={cn(
                          "text-white",
                          item.type === 'lost' ? 'bg-red-500' : 'bg-green-500'
                        )}
                      >
                        {item.type === 'lost' ? 'LOST' : 'FOUND'}
                      </Badge>
                      <div className="flex gap-1">
                        <div className={cn("h-2 w-2 rounded-full", getUrgencyColor(item.urgency))} />
                        <Badge variant="outline" className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{item.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <p className="text-sm text-gray-700">{item.description}</p>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4" />
                        {item.location}
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="h-4 w-4" />
                        {item.time}
                      </div>
                      
                      {item.reward && (
                        <div className="flex items-center gap-2 text-sm">
                          <Heart className="h-4 w-4 text-amber-600" />
                          <span className="font-semibold text-amber-700">Reward: {item.reward}</span>
                        </div>
                      )}
                      
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" className="flex-1">
                          <Phone className="h-4 w-4 mr-1" />
                          Contact
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Eye className="h-4 w-4 mr-1" />
                          Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="track" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-6 w-6 text-blue-600" />
                Track Your Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Input placeholder="Enter your report ID (e.g., LF001234)" className="flex-1" />
                  <Button>
                    <Search className="h-4 w-4 mr-2" />
                    Track
                  </Button>
                </div>
                
                <div className="text-center py-12 text-gray-500">
                  <Bell className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p>Enter your report ID to track the status</p>
                  <p className="text-sm">You'll receive updates via your chosen contact method</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-help" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-purple-600" />
                AI-Powered Lost & Found Assistant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-purple-200 bg-purple-50">
                    <CardContent className="p-6">
                      <div className="text-center space-y-3">
                        <div className="h-16 w-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center">
                          <Camera className="h-8 w-8 text-purple-600" />
                        </div>
                        <h3 className="font-semibold text-purple-800">Visual Recognition</h3>
                        <p className="text-sm text-purple-600">
                          Our AI can identify objects and match them with found items using advanced image recognition
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-blue-200 bg-blue-50">
                    <CardContent className="p-6">
                      <div className="text-center space-y-3">
                        <div className="h-16 w-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                          <Zap className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-blue-800">Smart Matching</h3>
                        <p className="text-sm text-blue-600">
                          Automatically matches lost and found items based on descriptions, location, and timing
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="text-center">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                    <Sparkles className="h-5 w-5 mr-2" />
                    Chat with AI Assistant
                  </Button>
                  <p className="text-sm text-gray-600 mt-2">Get personalized help with your lost item search</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}