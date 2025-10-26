
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from "@/components/ui/use-toast";
import { AtSign, Github, Linkedin, MapPin, Phone, Instagram } from 'lucide-react';

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
   e.preventDefault();

    const { name, email, message } = form;

    const mailtoLink = `mailto:bastianbondoux62@gmail.com?subject=Contact de ${encodeURIComponent(name)}&body=${encodeURIComponent(
      `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`;

    window.location.href = mailtoLink;
  
    // Simulate form submission success
    toast({
      title: "Message envoyé!",
      description: "Merci pour votre message. Je vous répondrai dans les plus brefs délais.",
    });

    // Reset form (in a real app, you would access the form with useRef or reset the state)
    (e.target as HTMLFormElement).reset();
  };
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  return (
    <div className="page-container min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Contactez-moi
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            N'hésitez pas à me contacter pour discuter de vos projets ou opportunités.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Informations de contact</CardTitle>
                <CardDescription>
                  Différentes façons de me joindre
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-3">
                  <AtSign className="h-5 w-5 text-portfolio-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Email</h3>
                    <p className="text-gray-600">bastianbondoux62@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="h-5 w-5 text-portfolio-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Téléphone</h3>
                    <p className="text-gray-600">+33 6 08 06 91 06</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-portfolio-primary mt-0.5" />
                  <div>
                    <h3 className="font-medium">Localisation</h3>
                    <p className="text-gray-600">Castelsarrasin, France</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h3 className="font-medium mb-4">Réseaux sociaux</h3>
                  <div className="flex space-x-4">
                    <a href="https://www.linkedin.com/in/bastian-bondoux-207978358/" className="p-2.5 bg-portfolio-muted rounded-full text-portfolio-primary hover:bg-portfolio-primary hover:text-white transition-colors">
                      <Linkedin className="h-5 w-5" />
                    </a>
                    <a href="https://github.com/BastianBondoux82/" className="p-2.5 bg-portfolio-muted rounded-full text-portfolio-primary hover:bg-portfolio-primary hover:text-white transition-colors">
                      <Github className="h-5 w-5" />
                    </a>
                    <a href="https://www.instagram.com/bastian.bdx/" className="p-2.5 bg-portfolio-muted rounded-full text-portfolio-primary hover:bg-portfolio-primary hover:text-white transition-colors">
                      <Instagram className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Envoyez-moi un message</CardTitle>
                <CardDescription>
                  Remplissez le formulaire ci-dessous et je vous répondrai dans les plus brefs délais.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white shadow-md rounded">
                  <h2 className="text-xl font-bold mb-4">Contactez-moi</h2>

                  <input
                    type="text"
                    name="name"
                    placeholder="Votre nom"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full p-2 mb-3 border rounded"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Votre email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full p-2 mb-3 border rounded"
                  />

                  <textarea
                    name="message"
                    placeholder="Votre message"
                    value={form.message}
                    onChange={handleChange}
                    required
                  
                    className="w-full p-2 mb-3 border rounded"
                  />

                  <Button
                    type="submit"
                    className="w-full bg-portfolio-primary hover:bg-portfolio-secondary"
                  >
                    Envoyer le message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
